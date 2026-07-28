import { chromium, firefox, webkit } from '@playwright/test';
import ConfigReader from '../Utilities/ConfigReader.js';

class DriverFactory {

    static browser = null;
    static context = null;
    static page = null;

    /**
     * Initialize Browser, Context and Page
     */
    static async initializeBrowser() {

        const browserName = ConfigReader.getBrowser();
        const headless = ConfigReader.getHeadless();

        switch (browserName.toLowerCase()) {

            case 'firefox':
                this.browser = await firefox.launch({ headless, slowMo: 1000 });
                break;

            case 'webkit':
                this.browser = await webkit.launch({ headless, slowMo: 1000 });
                break;

            case 'chromium':
            default:
                this.browser = await chromium.launch({ headless,slowMo: 1000 });
                break;
        }

        this.context = await this.browser.newContext();

        this.page = await this.context.newPage();

        this.page.setDefaultTimeout(
            ConfigReader.getTimeout()
        );

        return this.page;
    }

    static getBrowser() {
        return this.browser;
    }

    static getContext() {
        return this.context;
    }

    static getPage() {
        return this.page;
    }

    static async closeBrowser() {

        if (this.browser) {
            await this.browser.close();
        }

        this.browser = null;
        this.context = null;
        this.page = null;
    }

}

export default DriverFactory;