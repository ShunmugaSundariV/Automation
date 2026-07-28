import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

    testDir: './Tests',

    timeout: 30000,

    retries: 0,

    workers: 1,

  reporter: [
    ['list'],
    ['html', {
        outputFolder: 'playwright-report',
        open: 'always'
    }]
],
    use: {
        headless: false,
        screenshot: 'only-on-failure',
        trace: 'on-first-retry'
    },

    projects: [
        {
            name: 'chromium',
            use: {
                ...devices['Desktop Chrome']
            }
        }
    ]
});