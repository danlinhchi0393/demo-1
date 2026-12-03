import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  forbidOnly: Boolean(process.env.CI),
  reporter: [['list'], ['html', { open: 'never' }], ['json', { outputFile: 'test-results/results.json' }]],
  use: { baseURL: process.env.BASE_URL, testIdAttribute: 'data-testid' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
