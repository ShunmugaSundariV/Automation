import { test, expect } from '@playwright/test';

import BaseTest from '../Base/BaseTest.js';
import LoginPage from '../Pages/LoginPage.js';
import ConfigReader from '../Utilities/ConfigReader.js';
import DriverFactory from '../Base/DriverFactory.js';

BaseTest.initialize();

/*---------------------------------------------------------
    Valid Login Test
---------------------------------------------------------*/
test("Verify valid login", async () => {

    console.log("========== Valid Login Test Started ==========");

    const loginPage = new LoginPage();

    console.log("Entering valid username and password");

    await loginPage.login(
        ConfigReader.getUsername(),
        ConfigReader.getPassword()
    );

    console.log("Verifying Inventory page");

    await expect(
        DriverFactory.getPage()
    ).toHaveURL(/inventory/);

    console.log("Verifying Swag Labs title");

    const pageTitle = await DriverFactory
        .getPage()
        .locator(".app_logo")
        .textContent();

    expect(pageTitle).toBe("Swag Labs");

    console.log("Valid Login Test Passed");

});


/*---------------------------------------------------------
    Invalid Login Test
---------------------------------------------------------*/
test("Verify invalid login", async () => {

    console.log("========== Invalid Login Test Started ==========");

    const loginPage = new LoginPage();

    console.log("Entering invalid username and password");

    await loginPage.login(
        ConfigReader.getInvalidUsername(),
        ConfigReader.getInvalidPassword()
    );

    console.log("Verifying user remains on Login page");

    await expect(
        DriverFactory.getPage()
    ).toHaveURL(
        ConfigReader.getBaseURL() + "/"
    );

    console.log("Verifying error message");

    const errorMessage = await loginPage.getErrorMessage();

    expect(errorMessage).toContain(
        "Epic sadface: Username and password do not match any user in this service"
    );

    console.log("Invalid Login Test Passed");

});