import DriverFactory from "../Base/DriverFactory.js";
import CommonActions from "../Utilities/CommonActions.js";

class CheckoutInformationPage {

    constructor() {

        this.page = DriverFactory.getPage();

        /*---------------------------------------------------------
            Page Locator
        ---------------------------------------------------------*/
        this.pageTitle = this.page.locator('[data-test="title"]');

        /*---------------------------------------------------------
            Customer Information
        ---------------------------------------------------------*/
        this.firstName = this.page.locator('[data-test="firstName"]');

        this.lastName = this.page.locator('[data-test="lastName"]');

        this.postalCode = this.page.locator('[data-test="postalCode"]');

        /*---------------------------------------------------------
            Buttons
        ---------------------------------------------------------*/
        this.continueButton = this.page.locator('[data-test="continue"]');

        this.cancelButton = this.page.locator('[data-test="cancel"]');

    }

    /*=========================================================
                    PAGE METHODS
    =========================================================*/

    async getPageTitle() {

        return await CommonActions.getText(
            this.pageTitle
        );

    }

    /*=========================================================
                    CUSTOMER INFORMATION
    =========================================================*/

    async enterFirstName(firstName) {

        await CommonActions.fill(
            this.firstName,
            firstName
        );

    }

    async enterLastName(lastName) {

        await CommonActions.fill(
            this.lastName,
            lastName
        );

    }

    async enterPostalCode(postalCode) {

        await CommonActions.fill(
            this.postalCode,
            postalCode
        );

    }

    async enterCustomerInformation(
        firstName,
        lastName,
        postalCode
    ) {

        await this.enterFirstName(firstName);

        await this.enterLastName(lastName);

        await this.enterPostalCode(postalCode);

    }

    /*=========================================================
                    BUTTON METHODS
    =========================================================*/

    async clickContinue() {

        await CommonActions.click(
            this.continueButton
        );

    }

    async clickCancel() {

        await CommonActions.click(
            this.cancelButton
        );

    }

}

export default CheckoutInformationPage;