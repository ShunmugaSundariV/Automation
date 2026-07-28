import fs from "fs";
import path from "path";

class ScreenshotUtil {

    /**
     * Capture Screenshot
     */
    static async capture(page, testName) {

        const folderPath = "Screenshots";

        if (!fs.existsSync(folderPath)) {

            fs.mkdirSync(folderPath, {
                recursive: true
            });

        }

        const timeStamp = new Date()
            .toISOString()
            .replace(/[:.]/g, "-");

        const filePath = path.join(
            folderPath,
            `${timeStamp}-${testName}.png`
        );

        await page.screenshot({

            path: filePath,

            fullPage: true

        });

        return filePath;

    }

    /**
     * Capture Element Screenshot
     */
    static async captureElement(locator, elementName) {

        const folderPath = "Screenshots";

        if (!fs.existsSync(folderPath)) {

            fs.mkdirSync(folderPath, {
                recursive: true
            });

        }

        const timeStamp = new Date()
            .toISOString()
            .replace(/[:.]/g, "-");

        const filePath = path.join(
            folderPath,
            `${timeStamp}-${elementName}.png`
        );

        await locator.screenshot({

            path: filePath

        });

        return filePath;

    }

    /**
     * Check Screenshot Exists
     */
    static exists(filePath) {

        return fs.existsSync(filePath);

    }

    /**
     * Delete Screenshot
     */
    static delete(filePath) {

        if (fs.existsSync(filePath)) {

            fs.unlinkSync(filePath);

        }

    }

}

export default ScreenshotUtil;