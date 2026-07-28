import fs from "fs";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";


class PdfUtil {

    static async readPdf(filePath) {

        const data = new Uint8Array(
            fs.readFileSync(filePath)
        );

        const pdf = await pdfjsLib.getDocument({
            data
        }).promise;

        let text = "";

        for (let pageNo = 1; pageNo <= pdf.numPages; pageNo++) {

            const page = await pdf.getPage(pageNo);

            const content =
                await page.getTextContent();

            text += content.items
                .map(item => item.str)
                .join(" ");

        }

        return text;
    }

    static async verifyText(filePath, expectedText) {

        const pdfText =
            await this.readPdf(filePath);

        return pdfText.includes(expectedText);
    }

    static async verifyProducts(filePath, products) {

        const pdfText =
            await this.readPdf(filePath);

        for (const product of products) {

            if (!pdfText.includes(product.getName())) {

                throw new Error(
                    `${product.getName()} not found in PDF`
                );
            }
        }

        return true;
    }
}

export default PdfUtil;