class PriceUtil {

    /**
     * Remove '$' symbol and convert to number
     * Example:
     * "$29.99" -> 29.99
     */
    static extractAmount(priceText) {

        return parseFloat(
            priceText.replace(/[^0-9.]/g, "")
        );

    }

    /**
     * Calculate subtotal of selected products
     * Parameter:
     * Product[]
     */
    static calculateSubtotal(products) {

        let subtotal = 0;

        for (const product of products) {

            subtotal += this.extractAmount(
                product.getPrice()
            );

        }

        return subtotal;

    }

    /**
     * Calculate Total
     * subtotal + tax
     */
    static calculateTotal(subtotal, tax) {

        return Number(
            (subtotal + tax).toFixed(2)
        );

    }

    /**
     * Compare two prices
     */
    static compareAmount(expected, actual) {

        return Number(expected.toFixed(2))
            === Number(actual.toFixed(2));

    }

    /**
     * Format amount
     * Example:
     * 29.9 -> "$29.90"
     */
    static formatPrice(amount) {

        return `$${amount.toFixed(2)}`;

    }

}

export default PriceUtil;