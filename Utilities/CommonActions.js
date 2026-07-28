import DriverFactory from "../Base/DriverFactory.js";
import WaitUtil from "./WaitUtil.js";

class CommonActions {

    static getPage() {
        return DriverFactory.getPage();
    }

    /*---------------------------------------------------------
        Click Element
    ---------------------------------------------------------*/
    static async click(locator) {

        await WaitUtil.waitForVisible(locator);

        await locator.click();

    }

    /*---------------------------------------------------------
        Enter Text
    ---------------------------------------------------------*/
    static async fill(locator, value) {

        await WaitUtil.waitForVisible(locator);

        await locator.fill(value);

    }

    /*---------------------------------------------------------
        Clear Text
    ---------------------------------------------------------*/
    static async clear(locator) {

        await WaitUtil.waitForVisible(locator);

        await locator.clear();

    }

    /*---------------------------------------------------------
        Get Text
    ---------------------------------------------------------*/
    static async getText(locator) {

    await WaitUtil.waitForVisible(locator);

    return (await locator.innerText()).trim();

    }

    /*---------------------------------------------------------
        Get Input Value
    ---------------------------------------------------------*/
    static async getValue(locator) {

        await WaitUtil.waitForVisible(locator);

        return await locator.inputValue();

    }

    /*---------------------------------------------------------
        Check Visibility
    ---------------------------------------------------------*/
    static async isVisible(locator) {

        return await locator.isVisible();

    }

    /*---------------------------------------------------------
        Check Enabled
    ---------------------------------------------------------*/
    static async isEnabled(locator) {

        return await locator.isEnabled();

    }

    /*---------------------------------------------------------
        Get Element Count
    ---------------------------------------------------------*/
    static async getCount(locator) {

        return await locator.count();

    }

    /*---------------------------------------------------------
        Get Attribute
    ---------------------------------------------------------*/
    static async getAttribute(locator, attribute) {

        return await locator.getAttribute(attribute);

    }

    /*---------------------------------------------------------
        Hover Element
    ---------------------------------------------------------*/
    static async hover(locator) {

        await WaitUtil.waitForVisible(locator);

        await locator.hover();

    }

    /*---------------------------------------------------------
        Scroll Into View
    ---------------------------------------------------------*/
    static async scrollIntoView(locator) {

        await locator.scrollIntoViewIfNeeded();

    }

    /*---------------------------------------------------------
        Select Dropdown By Label
    ---------------------------------------------------------*/
    static async selectByLabel(locator, label) {

        await WaitUtil.waitForVisible(locator);

        await locator.selectOption({ label });

    }

    /*---------------------------------------------------------
        Select Dropdown By Value
    ---------------------------------------------------------*/
    static async selectByValue(locator, value) {

        await WaitUtil.waitForVisible(locator);

        await locator.selectOption(value);

    }

    /*---------------------------------------------------------
        Wait For Element
    ---------------------------------------------------------*/
    static async waitForVisible(locator) {

        await WaitUtil.waitForVisible(locator);

    }

    /*---------------------------------------------------------
        Wait For Hidden
    ---------------------------------------------------------*/
    static async waitForHidden(locator) {

        await WaitUtil.waitForHidden(locator);

    }

    /*---------------------------------------------------------
        Take Screenshot
    ---------------------------------------------------------*/
    static async takeScreenshot(path) {

        await this.getPage().screenshot({

            path: path,

            fullPage: true

        });

    }

    /*---------------------------------------------------------
        Get Current URL
    ---------------------------------------------------------*/
    static getCurrentURL() {

        return this.getPage().url();

    }

    /*---------------------------------------------------------
        Get Page Title
    ---------------------------------------------------------*/
    static async getPageTitle() {

        return await this.getPage().title();

    }

}

export default CommonActions;