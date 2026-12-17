import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const PAGES = ["/", "/shop", "/products/side-eye-dumpling", "/about", "/faq", "/cart", "/policies/shipping"];

const mode = async (page: Page) => (await page.locator("html").getAttribute("data-store-mode")) as "live" | "prelaunch";

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  return errors;
}

test.describe("every page", () => {
  for (const path of PAGES) {
    test(`${path} renders without errors and passes axe`, async ({ page }) => {
      const errors = collectErrors(page);
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1").first()).toBeVisible();
      // Scroll so reveal-on-scroll content is in its final state before the audit
      for (let i = 0; i < 12; i++) await page.mouse.wheel(0, 600);
      await page.waitForTimeout(800);
      const axe = await new AxeBuilder({ page } as unknown as ConstructorParameters<typeof AxeBuilder>[0]).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
      const serious = axe.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
      expect(errors).toEqual([]);
      // No horizontal scrolling
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(1);
    });
  }

  test("unknown and draft products are 404", async ({ page }) => {
    expect((await page.goto("/products/nope"))?.status()).toBe(404);
    expect((await page.goto("/products/bao-bandit"))?.status()).toBe(404); // placeholder template, status "draft"
  });
});

test("countdown shows live digits (pre-launch) or 'It's here' (live)", async ({ page }) => {
  await page.goto("/");
  if ((await mode(page)) === "live") {
    await expect(page.locator("#countdown-title").locator("..").locator("..")).toContainText("It's here");
    return;
  }
  await expect(page.getByTestId("countdown")).not.toContainText("--");
});

// With no email provider: dev = "demo" success, production = honest "not open yet" error.
test("early-access signup", async ({ page }) => {
  await page.goto("/");
  const section = page.locator("#early-access");
  await section.getByLabel("Email address").fill("not-an-email");
  await section.getByRole("button", { name: /early access/i }).click();
  await expect(section.getByRole("alert")).toContainText("valid email");
  await section.getByLabel("Email address").fill("test@example.com");
  await section.getByRole("checkbox").check();
  await section.getByRole("button", { name: /early access/i }).click();
  await expect(section.getByRole("status").or(section.getByRole("alert"))).toContainText(/on the list|aren't open yet/);
});

test("discount API validates codes", async ({ request }) => {
  const bad = await request.post("/api/discount", { data: { code: "NOPE" } });
  expect(bad.status()).toBe(404);
  const good = await request.post("/api/discount", { data: { code: "squeeze10" } });
  expect((await good.json()).discount.code).toBe("SQUEEZE10");
});

test.describe("pre-launch mode", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    test.skip((await mode(page)) !== "prelaunch", "store is live");
  });

  test("purchases are disabled in UI and API", async ({ page, request }) => {
    await page.goto("/products/side-eye-dumpling");
    await expect(page.getByTestId("add-to-cart")).toHaveCount(0);
    await expect(page.getByText("Dropping soon")).toBeVisible();
    const res = await request.post("/api/checkout", { data: { lines: [{ productSlug: "side-eye-dumpling", variantId: "classic", quantity: 1 }] } });
    expect(res.status()).toBe(403);
  });
});

test.describe("live mode", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    test.skip((await mode(page)) !== "live", "store is in pre-launch");
  });

  test("add to cart, persist, discount, totals", async ({ page }) => {
    await page.goto("/products/side-eye-dumpling");
    await page.getByRole("button", { name: "Increase quantity" }).click();
    await page.getByTestId("add-to-cart").click();
    const drawer = page.getByTestId("cart-drawer");
    await expect(drawer).toBeVisible();
    await expect(drawer).toContainText("Side-Eye Dumpling");
    await expect(page.getByTestId("cart-total")).toHaveText("$16.97"); // 2 × $5.99 + $4.99 shipping

    // 3 × $5.99 = $17.97 + $4.99 shipping
    await drawer.getByRole("button", { name: "Increase quantity" }).click();
    await expect(page.getByTestId("cart-total")).toHaveText("$22.96");

    // 10% off $17.97 = $1.80 off → $16.17 + $4.99
    await drawer.getByLabel("Discount code").fill("squeeze10");
    await drawer.getByRole("button", { name: "Apply" }).click();
    await expect(drawer).toContainText("SQUEEZE10");
    await expect(page.getByTestId("cart-total")).toHaveText("$21.16");

    // Persists across reloads
    await page.reload();
    await page.getByTestId("cart-button").click();
    await expect(page.getByTestId("cart-total")).toHaveText("$21.16");

    await page.getByRole("button", { name: /Remove Side-Eye Dumpling/ }).click();
    await expect(page.getByTestId("cart-drawer")).toContainText("cart is empty");
  });

  test("dumpling picker adds selected dumplings to the cart", async ({ page }) => {
    await page.goto("/#pick");
    const pick = page.locator("#pick");
    await pick.getByRole("button", { name: /^Select Side-Eye Dumpling/ }).click();
    await pick.getByRole("button", { name: "Increase quantity" }).first().click();
    await expect(pick.getByText(/2 picked/)).toBeVisible();
    await page.getByTestId("picker-add").click();
    await expect(page.getByTestId("cart-drawer")).toContainText("Side-Eye Dumpling");
    await expect(page.getByTestId("cart-total")).toHaveText("$16.97");
  });

  test("checkout API rejects bad input and over-stock", async ({ request }) => {
    const over = await request.post("/api/checkout", { data: { lines: [{ productSlug: "side-eye-dumpling", variantId: "classic", quantity: 99 }] } });
    // 409 when Stripe is configured, 503 when it isn't (checked first)
    expect([409, 503]).toContain(over.status());
    const empty = await request.post("/api/checkout", { data: { lines: [] } });
    expect([400, 503]).toContain(empty.status());
  });
});

test("mobile menu opens and navigates", async ({ page, isMobile }) => {
  test.skip(!isMobile);
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("dialog", { name: "Menu" }).getByRole("link", { name: "FAQ" }).click();
  await expect(page).toHaveURL(/\/faq/);
  await expect(page.getByRole("dialog", { name: "Menu" })).toHaveCount(0);
});
