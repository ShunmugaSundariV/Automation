import { expect } from "@playwright/test";
import DriverFactory from "../Base/DriverFactory.js";
import CommonActions from "../Utilities/CommonActions.js";
import Product from "../Models/Product.js";

class InventoryPage {

    constructor() {

        this.page = DriverFactory.getPage();

        /*---------------------------------------------------------
            Page Locators
        ---------------------------------------------------------*/
        this.appLogo = this.page.locator(".app_logo");

        /*---------------------------------------------------------
            Product Locators
        ---------------------------------------------------------*/
        this.productCards = this.page.locator(".inventory_item");

        this.productNames = this.page.locator(".inventory_item_name");

        this.productPrices = this.page.locator(".inventory_item_price");

        this.cartButtons = this.page.locator(
            'button[data-test*="add-to-cart"], button[data-test*="remove"]'
        );

        /*---------------------------------------------------------
            Cart Locators
        ---------------------------------------------------------*/
        this.cartIcon = this.page.locator(".shopping_cart_link");

        this.cartBadge = this.page.locator(".shopping_cart_badge");

        /*---------------------------------------------------------
            Sort Dropdown
        ---------------------------------------------------------*/
        this.sortDropdown = this.page.locator(
            '[data-test="product-sort-container"]'
        );

        /*---------------------------------------------------------
            Menu
        ---------------------------------------------------------*/
        this.menuButton = this.page.locator("#react-burger-menu-btn");

        this.logoutLink = this.page.locator("#logout_sidebar_link");

        this.resetAppStateLink = this.page.locator(
            "#reset_sidebar_link"
        );

    }

    /*=========================================================
                    PAGE METHODS
    =========================================================*/

    async getLogoText() {

        return await CommonActions.getText(
            this.appLogo
        );

    }

    async verifyInventoryPage() {

    expect(await this.getLogoText() ).toBe("Swag Labs");

    }

    async getProductCount() {

        return await CommonActions.getCount(
            this.productCards
        );

    }

    /*=========================================================
                    PRODUCT METHODS
    =========================================================*/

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

    return new Product(
        index,
        name,
        price
    );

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

    async clickAddToCart(index) {

        await CommonActions.click(
            this.cartButtons.nth(index)
        );

    }

    async clickRemove(index) {

        await CommonActions.click(
            this.cartButtons.nth(index)
        );

    }

    async getButtonText(index) {

        return await CommonActions.getText(
            this.cartButtons.nth(index)
        );

    }

    /*=========================================================
                    CART METHODS
    =========================================================*/

    async clickCart() {

        await CommonActions.click(
            this.cartIcon
        );

    }

    async getCartBadgeCount() {

        if (await this.cartBadge.count() === 0) {

            return 0;

        }

        return Number(
            await CommonActions.getText(
                this.cartBadge
            )
        );

    }

    async isCartBadgeVisible() {

        return await CommonActions.isVisible(
            this.cartBadge
        );

    }

    /*=========================================================
                    SORT METHODS
    =========================================================*/

    async selectSortOption(label) {

        await CommonActions.selectByLabel(
            this.sortDropdown,
            label
        );

    }

    async getSelectedSort() {

        return await this.sortDropdown.inputValue();

    }

    /*=========================================================
                    MENU METHODS
    =========================================================*/

    async openMenu() {

        await CommonActions.click(
            this.menuButton
        );

    }

    async logout() {

        await this.openMenu();

        await CommonActions.click(
            this.logoutLink
        );

    }

    async resetAppState() {

        await this.openMenu();

        await CommonActions.click(
            this.resetAppStateLink
        );

    }

}

export default InventoryPage;