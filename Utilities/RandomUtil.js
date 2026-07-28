class RandomUtil {

    /*---------------------------------------------------------
        Generate Random Number
    ---------------------------------------------------------*/
    static getRandomNumber(min, max) {

        return Math.floor(Math.random() * (max - min + 1)) + min;

    }

    /*---------------------------------------------------------
        Get Unique Random Indexes
    ---------------------------------------------------------*/
    static getUniqueRandomIndexes(totalItems, requiredItems) {

        if (requiredItems > totalItems) {

            throw new Error(
                "Required items cannot be greater than total items."
            );

        }

        const indexes = new Set();

        while (indexes.size < requiredItems) {

            indexes.add(
                this.getRandomNumber(0, totalItems - 1)
            );

        }

        return [...indexes];

    }

}

export default RandomUtil;