import DriverFactory from "../Base/DriverFactory.js";
import CommonActions from "../Utilities/CommonActions.js";
import DownloadUtil from "../Utilities/DownloadUtil.js";

class CheckoutCompletePage {

    constructor() {

        this.page = DriverFactory.getPage();

        /*---------------------------------------------------------
                        PAGE LOCATORS
        ---------------------------------------------------------*/

        this.pageTitle =
            this.page.locator(
                '[data-test="title"]'
            );

        this.successMessage =
            this.page.locator(
                '[data-test="complete-header"]'
            );

        this.completeText =
            this.page.locator(
                '[data-test="complete-text"]'
            );

        this.backHomeButton =
            this.page.locator(
                '[data-test="back-to-products"]'
            );

        this.generatePdfButton =
            this.page.locator(
                '[data-test="generate-pdf-order"]'
            );

    }

    /*=========================================================
                    PAGE METHODS
    =========================================================*/

    async getPageTitle() {

        return await CommonActions.getText(
            this.pageTitle
        );

    }

    async getSuccessMessage() {

        return await CommonActions.getText(
            this.successMessage
        );

    }

    async getCompleteText() {

        return await CommonActions.getText(
            this.completeText
        );

    }

    /*=========================================================
                    VALIDATION METHODS
    =========================================================*/

    async verifyOrderSuccess() {

        return (
            await this.getSuccessMessage()
        ) === "Thank you for your order!";

    }

    /*=========================================================
                    BUTTON METHODS
    =========================================================*/

    async clickBackHome() {

        await CommonActions.click(
            this.backHomeButton
        );

    }

    async clickGeneratePdf() {

        await CommonActions.click(
            this.generatePdfButton
        );

    }

    /*=========================================================
                    DOWNLOAD METHODS
    =========================================================*/

    async downloadInvoice() {

        const downloadPromise =
            this.page.waitForEvent(
                "download"
            );

        await this.clickGeneratePdf();

        const download =
            await downloadPromise;

        return await DownloadUtil.saveDownload(
            download
        );

    }

}

export default CheckoutCompletePage;