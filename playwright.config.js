// playwright.config.js
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  // Directory where your test files live
  testDir: './tests',

  // ─────────────────────────────────────────────
  // PARALLELISM CONFIG
  // ─────────────────────────────────────────────
  // How many test FILES run at the same time
  // On CI we use 2, locally we use 50% of CPU cores
  workers: process.env.CI ? 2 : '50%',

  // Fail the whole suite if more than 20% of tests fail
  // Useful to catch broken environments early
  maxFailures: process.env.CI ? 10 : undefined,

  // ─────────────────────────────────────────────
  // REPORTER CONFIG
  // ─────────────────────────────────────────────
  // On CI  → blob reporter (for shard merging) + list in terminal
  // Locally → HTML report (opens on failure)
  reporter: process.env.CI
    ? [
        ['blob', { outputDir: './blob-reports' }],
        ['list'],
      ]
    : [
        ['html', { open: 'on-failure' }],
        ['list'],
      ],

  // ─────────────────────────────────────────────
  // GLOBAL BROWSER SETTINGS
  // ─────────────────────────────────────────────
  use: {
    // The real website we are testing
    baseURL: 'https://www.saucedemo.com',

    // Run headless on CI, headed locally (so you can watch)
    headless: !!process.env.CI,

    // Screenshot on failure — helps debug CI issues
    screenshot: 'only-on-failure',

    // Record video on failure
    video: 'retain-on-failure',

    // Full page trace on first retry — great for debugging
    trace: 'on-first-retry',

    // How long to wait for actions (click, fill, etc.)
    actionTimeout: 10_000,

    // How long to wait for page navigation
    navigationTimeout: 30_000,
  },

  // Retry failed tests once on CI (flaky network etc.)
  retries: process.env.CI ? 1 : 0,

  // Timeout for each test
  timeout: 30_000,

  // Run tests in these browsers
  projects: [
    {
      name: 'chromium',
      use: { browserName: 'chromium' },
    },
    // Uncomment to also test Firefox and Safari:
    // { name: 'firefox',  use: { browserName: 'firefox' } },
    // { name: 'webkit',   use: { browserName: 'webkit' } },
  ],
});
