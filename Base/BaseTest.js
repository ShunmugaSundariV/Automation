import { test } from '@playwright/test';
import DriverFactory from './DriverFactory.js';
import ConfigReader from '../Utilities/ConfigReader.js';
import McpClient from "../MCP/MCPClient.js";

class BaseTest {

    /**
     * Initialize framework hooks
     */
    static initialize() {

        test.beforeAll(async () => {

            console.log('===================================');
            console.log('Framework Execution Started');
            console.log('===================================');

        });

        test.beforeEach(async () => {

            await DriverFactory.initializeBrowser();

            await DriverFactory.getPage().goto(
                ConfigReader.getBaseURL()
            );
           
        });

        test.afterEach(async ({}, testInfo) => {

        if (testInfo.status !== testInfo.expectedStatus) {


        const page = DriverFactory.getPage();


        const screenshotPath =
            `Screenshots/${Date.now()}-${testInfo.title}.png`;


        // Capture screenshot

        await page.screenshot({

            path: screenshotPath,

            fullPage: true

        });



        // Send failure details to MCP

        try {

            await McpClient.analyze({

                testName: testInfo.title,

                error:
                    testInfo.error?.message ||
                    "Unknown Error",


                screenshot:
                    screenshotPath,


                url:
                    page.url()

            });



        }

        catch(error) {


            console.log(
                "MCP Analysis Failed:",
                error.message
            );


        }


        }


        await DriverFactory.closeBrowser();


         });

        test.afterAll(async () => {

            console.log('===================================');
            console.log('Framework Execution Completed');
            console.log('===================================');

        });

    }

}

export default BaseTest;