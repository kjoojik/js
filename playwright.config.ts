import { defineConfig, devices } from '@playwright/test';
import { loadAgentConfig } from './tests/support/config';

const agentConfig = loadAgentConfig();
const baseURL = process.env.BASE_URL ?? agentConfig.app.baseUrl;
const isCi = Boolean(process.env.CI);

export default defineConfig({
  testDir: './tests/agents',
  fullyParallel: true,
  forbidOnly: isCi,
  retries: isCi ? 2 : 0,
  workers: process.env.PW_WORKERS ? Number(process.env.PW_WORKERS) : undefined,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/playwright-html', open: 'never' }],
    ['json', { outputFile: 'reports/playwright-results.json' }]
  ],
  use: {
    baseURL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    }
  ],
  outputDir: 'reports/test-artifacts'
});
