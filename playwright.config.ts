import { defineConfig, devices } from "@playwright/test";

// Runs against a server you start yourself: `npm run build && npm start`
// (set NEXT_PUBLIC_STORE_MODE=live before building to run the purchase tests).
export default defineConfig({
  testDir: "tests",
  timeout: 30_000,
  use: { baseURL: process.env.BASE_URL ?? "http://localhost:3000" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
});
