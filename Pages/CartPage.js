import DriverFactory from "../Base/DriverFactory.js";
import CommonActions from "../Utilities/CommonActions.js";

class CartPage {

    constructor() {

        this.page = DriverFactory.getPage();

        /*---------------------------------------------------------
            Cart Item Locators
        ---------------------------------------------------------*/
        this.cartItems = this.page.locator(".cart_item");

        this.cartItem = this.page.locator(".cart_item");

        this.productNames = this.page.locator(".inventory_item_name");

        this.productPrices = this.page.locator(".inventory_item_price");

        this.removeButtons = this.page.locator(
            'button[data-test*="remove"]'
        );

        /*---------------------------------------------------------
            Cart Buttons
        ---------------------------------------------------------*/
        this.continueShoppingButton = this.page.locator(
            '[data-test="continue-shopping"]'
        );

        this.checkoutButton = this.page.locator(
            '[data-test="checkout"]'
        );

    }

    /*=========================================================
                    PAGE METHODS
    =========================================================*/

    async getCartItemCount() {

        return await CommonActions.getCount(
            this.cartItems
        );

    }

    /*=========================================================
                    PRODUCT METHODS
    =========================================================*/

   async getProductName(index){

    return await CommonActions.getText(
        this.productNames.nth(index)
    );

   }

    async getProductPrice(index) {

        return await CommonActions.getText(
            this.productPrices.nth(index)
        );

    }

    async getAllProductNames() {

    const names = [];

    const count = await this.getCartItemCount();

    for (let i = 0; i < count; i++) {

        const productName =
            await this.getProductName(i);

        names.push(
            productName.trim()
        );

    }

    return names;

    }

    async getAllProductPrices() {

        const prices = [];

        const count = await this.getCartItemCount();

        for (let i = 0; i < count; i++) {

            prices.push(
                await this.getProductPrice(i)
            );

        }

        return prices;

    }

   async removeProduct(productName) {

    const cartItem = this.page.locator(".cart_item").filter({

        has: this.page.locator(
            ".inventory_item_name",
            { hasText: productName }
        )

    });

    const removeButton = cartItem.locator(
        'button[data-test*="remove"]'
    );

    await CommonActions.click(removeButton);

    }


    /*=========================================================
                    BUTTON METHODS
    =========================================================*/

    async clickContinueShopping() {

        await CommonActions.click(
            this.continueShoppingButton
        );

    }

    async clickCheckout() {

        await CommonActions.click(
            this.checkoutButton
        );

    }

}

export default CartPage;