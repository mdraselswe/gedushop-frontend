import { defineConfig, devices } from "@playwright/test";

/**
 * Runs against the real static export (`out/`), because that is what ships.
 * Every call to the shop is mocked in tests/e2e/mocks.ts, so these tests can
 * never place an order on the live store. Run `npm run build` first.
 */
const PORT = 4173;

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  // Static pages under several browsers at once slowed hydration past the test timeouts.
  workers: 2,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  // A client navigation can pass 5s while this machine is busy, which failed correct pages.
  expect: { timeout: 10000 },
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: `node tests/e2e/static-server.mjs ${PORT}`,
    url: `http://127.0.0.1:${PORT}/`,
    reuseExistingServer: !process.env.CI,
  },
});
