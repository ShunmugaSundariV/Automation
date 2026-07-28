class WaitUtil {

    /**
     * Wait until element is visible
     */
    static async waitForVisible(locator, timeout = 10000) {

        await locator.waitFor({

            state: "visible",

            timeout

        });

    }

    /**
     * Wait until element is hidden
     */
    static async waitForHidden(locator, timeout = 10000) {

        await locator.waitFor({

            state: "hidden",

            timeout

        });

    }

    /**
     * Wait until element is attached to DOM
     */
    static async waitForAttached(locator, timeout = 10000) {

        await locator.waitFor({

            state: "attached",

            timeout

        });

    }

    /**
     * Wait until element is detached from DOM
     */
    static async waitForDetached(locator, timeout = 10000) {

        await locator.waitFor({

            state: "detached",

            timeout

        });

    }

    /**
     * Wait for page URL
     */
    static async waitForURL(page, url, timeout = 10000) {

        await page.waitForURL(url, {

            timeout

        });

    }

    /**
     * Wait for page load state
     */
    static async waitForPageLoad(page) {

        await page.waitForLoadState("load");

    }

    /**
     * Wait for DOM Content Loaded
     */
    static async waitForDOMLoaded(page) {

        await page.waitForLoadState("domcontentloaded");

    }

    /**
     * Wait for Network Idle
     */
    static async waitForNetworkIdle(page) {

        await page.waitForLoadState("networkidle");

    }

    /**
     * Static wait (Use only if absolutely necessary)
     */
    static async wait(milliseconds) {

        return new Promise(resolve =>
            setTimeout(resolve, milliseconds)
        );

    }

}

export default WaitUtil;