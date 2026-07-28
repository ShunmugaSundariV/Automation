import DriverFactory from "../Base/DriverFactory.js";
import CommonActions from "../Utilities/CommonActions.js";
import Product from "../Models/Product.js";

class CheckoutOverviewPage {

    constructor() {

        this.page = DriverFactory.getPage();

        /*---------------------------------------------------------
            Page Locator
        ---------------------------------------------------------*/
        this.pageTitle = this.page.locator('[data-test="title"]');

        /*---------------------------------------------------------
            Product Locators
        ---------------------------------------------------------*/
        this.productItems = this.page.locator(".cart_item");

        this.productNames = this.page.locator('[data-test="inventory-item-name"]');

        this.productPrices = this.page.locator(".inventory_item_price");

        /*---------------------------------------------------------
            Summary Information
        ---------------------------------------------------------*/
        this.paymentInformation = this.page.locator(
            '[data-test="payment-info-value"]'
        );

        this.shippingInformation = this.page.locator(
            '[data-test="shipping-info-value"]'
        );

        this.itemTotal = this.page.locator(
            '[data-test="subtotal-label"]'
        );

        this.tax = this.page.locator(
            '[data-test="tax-label"]'
        );

        this.total = this.page.locator(
            '[data-test="total-label"]'
        );

        /*---------------------------------------------------------
            Buttons
        ---------------------------------------------------------*/
        this.finishButton = this.page.locator(
            '[data-test="finish"]'
        );

        this.cancelButton = this.page.locator(
            '[data-test="cancel"]'
        );

    }

    /*=========================================================
                    PAGE
    =========================================================*/

    async getPageTitle(){

    const title = await this.page.locator('[data-test="title"]').innerText();
    return title.trim();

    }

    /*=========================================================
                    PRODUCTS
    =========================================================*/

    async getProductCount() {

        return await CommonActions.getCount(
            this.productItems
        );

    }

    async getProductName(index) {

        return await CommonActions.getText(
            this.productNames.nth(index)
        );

    }


    async getProductPrice(index) {

        return await CommonActions.getText(
            this.productPrices.nth(index)
        );

    }

    async getProduct(index) {

        const name = await this.getProductName(index);

        const price = await this.getProductPrice(index);

        return new Product(index, name, price);
    }

    async getAllProducts() {

        const products = [];

        const count = await this.getProductCount();

        for (let i = 0; i < count; i++) {

            products.push(
                await this.getProduct(i)
            );

        }

        return products;

    }
    async getAllProductNames() {

    const names = [];

    const count = await this.getProductCount();

    for (let i = 0; i < count; i++) {

        names.push(
            await this.getProductName(i)
        );

    }

    return names;

}

    /*=========================================================
                    SUMMARY
    =========================================================*/

    async getPaymentInformation() {

        return await CommonActions.getText(
            this.paymentInformation
        );

    }

    async getShippingInformation() {

        return await CommonActions.getText(
            this.shippingInformation
        );

    }

    async getItemTotal() {

        return await CommonActions.getText(
            this.itemTotal
        );

    }

    async getTax() {

        return await CommonActions.getText(
            this.tax
        );

    }

    async getTotal() {

        return await CommonActions.getText(
            this.total
        );

    }

    /*=========================================================
                    BUTTONS
    =========================================================*/

    async clickFinish() {

        await CommonActions.click(
            this.finishButton
        );

    }

    async clickCancel() {

        await CommonActions.click(
            this.cancelButton
        );

    }

}

export default CheckoutOverviewPage;