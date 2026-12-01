import { defineConfig, devices } from "@playwright/test";

/**
 * E2E tests run against the local preview build (drafts included), because that's where the
 * interactive demos live until content is published. Run `npm run build:preview` first.
 */
export default defineConfig({
  testDir: "tests/e2e",
  timeout: 30_000,
  retries: 0,
  use: { baseURL: "http://localhost:3100", reducedMotion: "reduce" },
  webServer: {
    command: "npm run start:preview",
    url: "http://localhost:3100",
    reuseExistingServer: true,
    timeout: 60_000,
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
});
