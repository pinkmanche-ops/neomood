import "server-only";
import { createHash } from "node:crypto";
import { emailProvider } from "@/lib/integrations";

export type SubscribeResult = { ok: true; mode: "klaviyo" | "mailchimp" | "demo" } | { ok: false; error: string };

async function klaviyo(email: string, source: string): Promise<SubscribeResult> {
  const res = await fetch("https://a.klaviyo.com/api/profile-subscription-bulk-create-jobs", {
    method: "POST",
    headers: {
      Authorization: `Klaviyo-API-Key ${process.env.KLAVIYO_PRIVATE_API_KEY}`,
      revision: "2024-10-15",
      "Content-Type": "application/vnd.api+json",
      Accept: "application/vnd.api+json",
    },
    body: JSON.stringify({
      data: {
        type: "profile-subscription-bulk-create-job",
        attributes: {
          custom_source: `NEOMOOD ${source}`.slice(0, 100),
          profiles: {
            data: [{ type: "profile", attributes: { email, subscriptions: { email: { marketing: { consent: "SUBSCRIBED" } } } } }],
          },
        },
        relationships: { list: { data: { type: "list", id: process.env.KLAVIYO_LIST_ID } } },
      },
    }),
  });
  if (res.ok) return { ok: true, mode: "klaviyo" };
  console.error("[subscribe] klaviyo", res.status, await res.text().catch(() => ""));
  return { ok: false, error: "Couldn't sign you up right now. Try again later." };
}

async function mailchimp(email: string, source: string): Promise<SubscribeResult> {
  const key = process.env.MAILCHIMP_API_KEY!;
  const dc = key.split("-")[1];
  const list = process.env.MAILCHIMP_AUDIENCE_ID!;
  const hash = createHash("md5").update(email.toLowerCase()).digest("hex");
  const auth = `Basic ${Buffer.from(`neomood:${key}`).toString("base64")}`;
  const base = `https://${dc}.api.mailchimp.com/3.0/lists/${list}/members/${hash}`;
  const status = process.env.MAILCHIMP_STATUS === "subscribed" ? "subscribed" : "pending";

  const res = await fetch(base, {
    method: "PUT",
    headers: { Authorization: auth, "Content-Type": "application/json" },
    body: JSON.stringify({ email_address: email, status_if_new: status }),
  });
  if (!res.ok) {
    console.error("[subscribe] mailchimp", res.status, await res.text().catch(() => ""));
    return { ok: false, error: "Couldn't sign you up right now. Try again later." };
  }
  // Tag the contact (non-fatal if it fails)
  await fetch(`${base}/tags`, {
    method: "POST",
    headers: { Authorization: auth, "Content-Type": "application/json" },
    body: JSON.stringify({ tags: [{ name: "early-access", status: "active" }, { name: source.slice(0, 50), status: "active" }] }),
  }).catch(() => {});
  return { ok: true, mode: "mailchimp" };
}

export async function subscribe(email: string, source: string): Promise<SubscribeResult> {
  const provider = emailProvider();
  if (provider === "klaviyo") return klaviyo(email, source);
  if (provider === "mailchimp") return mailchimp(email, source);

  // DEMO MODE — nothing is stored.
  if (process.env.NODE_ENV === "production") {
    return { ok: false, error: "Signups aren't open yet — follow us on social for updates." };
  }
  console.info(`[subscribe] DEMO MODE (not saved): ${email} via ${source}`);
  return { ok: true, mode: "demo" };
}
