import fs from "fs";
import path from "path";

class DownloadUtil {

    /**
     * Save downloaded file
     */
    static async saveDownload(download, folderPath = "Downloads") {

        if (!fs.existsSync(folderPath)) {

            fs.mkdirSync(folderPath, {
                recursive: true
            });

        }

        const filePath = path.join(
            folderPath,
            download.suggestedFilename()
        );

        await download.saveAs(filePath);

        return filePath;

    }

    /**
     * Verify file exists
     */
    static fileExists(filePath) {

        return fs.existsSync(filePath);

    }

    /**
     * Get downloaded file name
     */
    static getFileName(filePath) {

        return path.basename(filePath);

    }

    /**
     * Get downloaded file extension
     */
    static getFileExtension(filePath) {

        return path.extname(filePath);

    }

    /**
     * Get downloaded file size
     */
    static getFileSize(filePath) {

        if (!this.fileExists(filePath)) {

            throw new Error(
                `File not found: ${filePath}`
            );

        }

        return fs.statSync(filePath).size;

    }

    /**
     * Validate downloaded PDF
     */
    static validateDownload(filePath) {

        if (!this.fileExists(filePath)) {

            throw new Error(
                "Downloaded file not found."
            );

        }

        if (
            this.getFileExtension(filePath).toLowerCase() !== ".pdf"
        ) {

            throw new Error(
                "Downloaded file is not a PDF."
            );

        }

        if (
            this.getFileSize(filePath) === 0
        ) {

            throw new Error(
                "Downloaded PDF is empty."
            );

        }

        return true;

    }

    /**
     * Delete downloaded file
     */
    static deleteFile(filePath) {

        if (this.fileExists(filePath)) {

            fs.unlinkSync(filePath);

        }

    }

}

export default DownloadUtil;