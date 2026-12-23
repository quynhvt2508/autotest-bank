import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  retries: process.env.CI ? 2 : 0,
  reporter: 'html',
  use: {
    baseURL: 'https://parabank.parasoft.com/parabank/',
    // Máy nào có proxy qua biến môi trường thì dùng, không có thì bỏ qua
    ...(process.env.https_proxy
      ? { proxy: { server: process.env.https_proxy } }
      : {}),
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
