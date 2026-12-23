import { defineConfig, devices } from "@playwright/test";

const port = Number(process.env.PORT ?? 4173);

// Runs against the built site, so build first.
export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  outputDir: `test-results/${port}`,
  use: { baseURL: `http://localhost:${port}` },
  webServer: { command: "node scripts/serve.mjs", port, env: { PORT: String(port) }, reuseExistingServer: false },
  projects: [
    { name: "phone", use: { ...devices["Pixel 7"], viewport: { width: 360, height: 740 } } },
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
  ],
});
