import { test, expect } from '@playwright/test';

import BaseTest from '../Base/BaseTest.js';
import DriverFactory from "../Base/DriverFactory.js";

import LoginPage from '../Pages/LoginPage.js';
import InventoryPage from '../Pages/InventoryPage.js';
import CartPage from '../Pages/CartPage.js';
import CheckoutInformationPage from '../Pages/CheckoutInformationPage.js';
import CheckoutOverviewPage from '../Pages/CheckoutOverviewPage.js';
import CheckoutCompletePage from '../Pages/CheckoutCompletePage.js';

import ConfigReader from '../Utilities/ConfigReader.js';
import RandomUtil from '../Utilities/RandomUtil.js';
import ReportManager from '../Utilities/ReportManager.js';
import PriceUtil from '../Utilities/PriceUtil.js';
import DownloadUtil from "../Utilities/DownloadUtil.js";
import PdfUtil from "../Utilities/PdfUtil.js";

BaseTest.initialize();

/*---------------------------------------------------------
            Complete Purchase Flow
---------------------------------------------------------*/
test("Verify Complete Purchase Flow", async () => {

    ReportManager.startTest("Verify Complete Purchase Flow");

    /*---------------------------------------------------------
                    LOGIN
    ---------------------------------------------------------*/

    ReportManager.info("Login Started");

    const loginPage = new LoginPage();

    await loginPage.login(

        ConfigReader.getUsername(),

        ConfigReader.getPassword()

    );

    ReportManager.pass( "Login Successful");

    /*---------------------------------------------------------
            VERIFY INVENTORY PAGE
    ---------------------------------------------------------*/

   const inventoryPage = new InventoryPage();

   await inventoryPage.verifyInventoryPage();

   ReportManager.pass("Inventory Page Verified");

    /*---------------------------------------------------------
            RANDOM PRODUCT SELECTION
    ---------------------------------------------------------*/

    ReportManager.step("Selecting 2 Random Products");

    const productCount = await inventoryPage.getProductCount();

    
    const randomIndexes = RandomUtil.getUniqueRandomIndexes(
        productCount, 2);

    const selectedProducts = [];

    for (const index of randomIndexes) {

        const product =
            await inventoryPage.getProduct(
                index
            );

        selectedProducts.push(product);

        await inventoryPage.clickAddToCart(index);

        ReportManager.pass( `${product.getName()} Added`);

    }

    /*---------------------------------------------------------
            VERIFY CART BADGE
    ---------------------------------------------------------*/

    expect( await inventoryPage.getCartBadgeCount() ).toBe(2);

    ReportManager.pass("Cart Badge = 2");

    /*---------------------------------------------------------
                OPEN CART
    ---------------------------------------------------------*/

    await inventoryPage.clickCart();

    const cartPage = new CartPage();

    ReportManager.step("Verifying Cart Products" );

    const cartNames = await cartPage.getAllProductNames();

    for (const product of selectedProducts) {

        expect(cartNames) .toContain( product.getName() );

    }

    ReportManager.pass( "Selected Products Verified");

     /*---------------------------------------------------------
                CONTINUE SHOPPING
    ---------------------------------------------------------*/

    ReportManager.step(
        "Continue Shopping"
    );

    await cartPage.clickContinueShopping();

    ReportManager.pass(
        "Returned To Inventory Page"
    );

 /*---------------------------------------------------------
        ADD ONE MORE RANDOM PRODUCT
---------------------------------------------------------*/

ReportManager.step(
    "Adding Third Product"
);

let thirdProduct;

for (let attempt = 1; attempt <= productCount; attempt++) {

    const randomIndex =
        RandomUtil.getRandomNumber(
            0,
            productCount - 1
        );

    const product =
        await inventoryPage.getProduct(
            randomIndex
        );

    const alreadySelected =
        selectedProducts.some(
            p => p.getName() === product.getName()
        );

    if (!alreadySelected) {

        thirdProduct = product;

        selectedProducts.push(product);

        await inventoryPage.clickAddToCart(
            randomIndex
        );

        ReportManager.pass(
            `${product.getName()} Added`
        );

        break;

    }

}

/*---------------------------------------------------------
        VERIFY THIRD PRODUCT FOUND
---------------------------------------------------------*/

if (!thirdProduct) {

    throw new Error(
        "Unable to find a new product to add to cart."
    );

}
    /*---------------------------------------------------------
                VERIFY CART BADGE = 3
    ---------------------------------------------------------*/

    expect(
        await inventoryPage.getCartBadgeCount()
    ).toBe(3);

    ReportManager.pass(
        "Cart Badge Verified = 3"
    );

    /*---------------------------------------------------------
                    OPEN CART
    ---------------------------------------------------------*/

    await inventoryPage.clickCart();

    expect(
        await cartPage.getCartItemCount()
    ).toBe(3);

    ReportManager.pass(
        "Three Products Present In Cart"
    );

    /*---------------------------------------------------------
                REMOVE FIRST PRODUCT
    ---------------------------------------------------------*/

    ReportManager.step(
        "Removing First Product"
    );

    const removedProduct =
        selectedProducts.shift();

    await cartPage.removeProduct(
        removedProduct.getName()
    );

    ReportManager.pass(
        `${removedProduct.getName()} Removed`
    );

    /*---------------------------------------------------------
            VERIFY CART BADGE = 2
    ---------------------------------------------------------*/

    expect(
        await cartPage.getCartItemCount()
    ).toBe(2);

    ReportManager.pass(
        "Cart Updated Successfully"
    );

    /*---------------------------------------------------------
            CONTINUE SHOPPING
    ---------------------------------------------------------*/

    await cartPage.clickContinueShopping();

    /*---------------------------------------------------------
        VERIFY REMOVE CHANGED TO ADD TO CART
    ---------------------------------------------------------*/

    ReportManager.step(
        "Verifying Button Changed"
    );

    const buttonText =
        await inventoryPage.getButtonText(
            removedProduct.getIndex()
        );

    expect(
        buttonText
    ).toContain("Add");

    ReportManager.pass(
        "Button Changed To Add To Cart"
    );

    /*---------------------------------------------------------
                OPEN CART
    ---------------------------------------------------------*/

    await inventoryPage.clickCart();

    /*---------------------------------------------------------
                    CHECKOUT
    ---------------------------------------------------------*/

    await cartPage.clickCheckout();

    ReportManager.pass(
        "Checkout Started"
    );

    /*---------------------------------------------------------
            CHECKOUT INFORMATION
    ---------------------------------------------------------*/

    const checkoutInformationPage =
        new CheckoutInformationPage();

    expect(
        await checkoutInformationPage.getPageTitle()
    ).toBe(
        "Checkout: Your Information"
    );

    ReportManager.pass(
        "Checkout Information Page Verified"
    );

    ReportManager.step(
        "Entering Customer Information"
    );

    await checkoutInformationPage
        .enterCustomerInformation(

            ConfigReader.getFirstName(),

            ConfigReader.getLastName(),

            ConfigReader.getPostalCode()

        );

    ReportManager.pass(
        "Customer Information Entered"
    );

    await checkoutInformationPage
        .clickContinue();

    ReportManager.pass(
        "Navigated To Checkout Overview"
    );

        /*---------------------------------------------------------
            CHECKOUT OVERVIEW
    ---------------------------------------------------------*/

    const checkoutOverviewPage =
        new CheckoutOverviewPage();

    expect(
        await checkoutOverviewPage.getPageTitle()
    ).toBe(
        "Checkout: Overview"
    );

    ReportManager.pass(
        "Checkout Overview Verified"
    );

    /*---------------------------------------------------------
            VERIFY SELECTED PRODUCTS
    ---------------------------------------------------------*/

    ReportManager.step(
        "Verifying Selected Products"
    );

    const overviewProducts =
        await checkoutOverviewPage
            .getAllProductNames();

    for (const product of selectedProducts) {

        expect(
            overviewProducts
        ).toContain(
            product.getName()
        );

    }

    ReportManager.pass(
        "Selected Products Verified"
    );

    /*---------------------------------------------------------
            VERIFY ITEM TOTAL
    ---------------------------------------------------------*/

    ReportManager.step(
        "Verifying Item Total"
    );

    const expectedSubtotal =
        PriceUtil.calculateSubtotal(
            selectedProducts
        );

    const actualSubtotal =
        PriceUtil.extractAmount(

            await checkoutOverviewPage
                .getItemTotal()

        );

    expect(

        PriceUtil.compareAmount(

            expectedSubtotal,

            actualSubtotal

        )

    ).toBeTruthy();

    ReportManager.pass(
        "Item Total Verified"
    );

    /*---------------------------------------------------------
            VERIFY TAX
    ---------------------------------------------------------*/

    const taxAmount =
        PriceUtil.extractAmount(

            await checkoutOverviewPage
                .getTax()

        );

    expect(
        taxAmount
    ).toBeGreaterThan(0);

    ReportManager.pass(
        "Tax Verified"
    );

    /*---------------------------------------------------------
            VERIFY TOTAL
    ---------------------------------------------------------*/

    const expectedTotal =
        PriceUtil.calculateTotal(

            expectedSubtotal,

            taxAmount

        );

    const actualTotal =
        PriceUtil.extractAmount(

            await checkoutOverviewPage
                .getTotal()

        );

    expect(

        PriceUtil.compareAmount(

            expectedTotal,

            actualTotal

        )

    ).toBeTruthy();

    ReportManager.pass(
        "Grand Total Verified"
    );

    /*---------------------------------------------------------
                    FINISH
    ---------------------------------------------------------*/

    ReportManager.step(
        "Completing Order"
    );

    await checkoutOverviewPage
        .clickFinish();

    /*---------------------------------------------------------
            ORDER COMPLETED
    ---------------------------------------------------------*/

    const checkoutCompletePage =
        new CheckoutCompletePage();

    expect(

        await checkoutCompletePage
            .getSuccessMessage()

    ).toBe(
        "Thank you for your order!"
    );

    ReportManager.pass(
        "Order Completed Successfully"
    );

    /*---------------------------------------------------------
            BACK HOME
    ---------------------------------------------------------*/

    await checkoutCompletePage
        .clickBackHome();

    expect(

        await inventoryPage
            .getLogoText()

    ).toBe(
        "Swag Labs"
    );

    ReportManager.pass(
        "Returned To Inventory Page"
    );

    /*---------------------------------------------------------
            TEST COMPLETED
    ---------------------------------------------------------*/

    ReportManager.endTest(
        "Verify Complete Purchase Flow"
    );

});

test(
    "Verify Order Completion and PDF Download Validation",
    async () => {

        ReportManager.startTest(
            "Verify Order Completion and PDF Download Validation"
        );

        /*---------------------------------------------------------
                        LOGIN
        ---------------------------------------------------------*/

        ReportManager.step(
            "Login with valid credentials"
        );

        const loginPage =
            new LoginPage();

        await loginPage.login(

            ConfigReader.getUsername(),

            ConfigReader.getPassword()

        );

        ReportManager.pass(
            "Login Successful"
        );

        /*---------------------------------------------------------
                    INVENTORY PAGE
        ---------------------------------------------------------*/

        const inventoryPage =
            new InventoryPage();

        await inventoryPage.verifyInventoryPage();

        ReportManager.pass(
            "Inventory Page Verified"
        );

        /*---------------------------------------------------------
                    ADD 5 PRODUCTS
        ---------------------------------------------------------*/

        ReportManager.step(
            "Adding 5 Random Products"
        );

        const productCount =
            await inventoryPage.getProductCount();

        const randomIndexes =
            RandomUtil.getUniqueRandomIndexes(
                productCount,
                5
            );

        const selectedProducts = [];

        for (const index of randomIndexes) {

            const product =
                await inventoryPage.getProduct(
                    index
                );

            selectedProducts.push(
                product
            );

            await inventoryPage.clickAddToCart(
                index
            );

        }

        ReportManager.pass(
            "Five Products Added Successfully"
        );

        /*---------------------------------------------------------
                        CART
        ---------------------------------------------------------*/

        await inventoryPage.clickCart();

        const cartPage =
            new CartPage();

        expect(
            await cartPage.getCartItemCount()
        ).toBe(5);

        ReportManager.pass(
            "Cart Verified"
        );

        /*---------------------------------------------------------
                    CHECKOUT
        ---------------------------------------------------------*/

        await cartPage.clickCheckout();

        const checkoutInformationPage =
            new CheckoutInformationPage();

        await checkoutInformationPage
            .enterCustomerInformation(

                ConfigReader.getFirstName(),

                ConfigReader.getLastName(),

                ConfigReader.getPostalCode()

            );

        await checkoutInformationPage
            .clickContinue();

        ReportManager.pass(
            "Customer Information Entered"
        );

        /*---------------------------------------------------------
                    FINISH ORDER
        ---------------------------------------------------------*/

        const checkoutOverviewPage =
            new CheckoutOverviewPage();

        await checkoutOverviewPage
            .clickFinish();

        ReportManager.pass(
            "Order Completed"
        );

        /*---------------------------------------------------------
                ORDER COMPLETE
        ---------------------------------------------------------*/

        const checkoutCompletePage =
            new CheckoutCompletePage();

        expect(

            await checkoutCompletePage
                .getSuccessMessage()

        ).toBe(
            "Thank you for your order!"
        );

        ReportManager.pass(
            "Order Completed Successfully"
        );

        /*---------------------------------------------------------
                DOWNLOAD PDF
        ---------------------------------------------------------*/

        ReportManager.step(
            "Downloading Invoice PDF"
        );

        const filePath =
            await checkoutCompletePage
                .downloadInvoice();

        ReportManager.pass(
            "Invoice Downloaded Successfully"
        );

        /*---------------------------------------------------------
                VALIDATE PDF FILE
        ---------------------------------------------------------*/

        DownloadUtil.validateDownload(
            filePath
        );

        ReportManager.pass(
            "Downloaded PDF Validated"
        );

        /*---------------------------------------------------------
                VALIDATE PDF CONTENT
        ---------------------------------------------------------*/

        await PdfUtil.verifyProducts(

            filePath,

            selectedProducts

        );

        ReportManager.pass(
            "Product Names Verified In PDF"
        );

        expect(

            await PdfUtil.verifyText(

                filePath,

                "Swag Labs"

            )

        ).toBeTruthy();

        ReportManager.pass(
            "Company Name Verified"
        );

        expect(

            await PdfUtil.verifyText(

                filePath,

                ConfigReader.getFirstName()

            )

        ).toBeTruthy();

        ReportManager.pass(
            "Customer Name Verified"
        );

        /*---------------------------------------------------------
                    CLEANUP
        ---------------------------------------------------------*/

        DownloadUtil.deleteFile(
            filePath
        );

        ReportManager.pass(
            "Downloaded PDF Deleted"
        );

        ReportManager.endTest(
            "Verify Order Completion and PDF Download Validation"
        );

    }
);


