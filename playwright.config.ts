import { defineConfig, devices } from '@playwright/test';
import { config } from './config/environment.config';

// Note: dotenv.config() is loaded in environment.config.ts, so .env variables are available

/**
 * Read environment variables from file.
 * Note: baseURL is managed in config/environment.config.ts
 * Tests should use config.baseUrl from environment.config.ts
 */

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only - reduced to 1 to avoid multiple signup attempts */
  retries: process.env.CI ? 1 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['list'],
    ['json', { outputFile: 'test-results/results.json' }],
  ],
  /* Maximum time each test can take. Uses value from environment.config.ts */
  timeout: config.timeouts.test,

  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Note: baseURL is not set here. Tests should use config.baseUrl from environment.config.ts */
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    /* Maximum time each action such as `click()` can take. Uses value from environment.config.ts */
    actionTimeout: config.timeouts.action,
    /* Navigation timeout. Uses value from environment.config.ts 
    usage is when no explicit timeout is passed in the action like - Code calls page.goto() without a timeout parameter*/ 
    navigationTimeout: config.timeouts.navigation,
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // Firefox and Safari can be enabled later by uncommenting below
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],

  /* Run the local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://127.0.0.1:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
