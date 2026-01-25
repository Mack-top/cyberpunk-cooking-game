
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: './tests',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? 1 : undefined,
    timeout: 60 * 1000, // Increase result timeout to 60s
    reporter: 'html',
    use: {
        baseURL: 'http://localhost:13006',
        trace: 'on-first-retry',
        screenshot: 'only-on-failure',
    },
    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] },
        },
    ],
    webServer: {
        command: 'npm run dev -- --port 13006',
        url: 'http://localhost:13006',
        reuseExistingServer: false,
        timeout: 120 * 1000,
    },
});
