class DebugCollector {

    static collectFailureData({

        testName,
        error,
        screenshot,
        url,
        locator = "",
        browser = "",
        trace = ""

    }) {

        return {

            testName,
            errorMessage: error,
            screenshotPath: screenshot,
            pageUrl: url,
            locator,
            browser,
            trace,
            timestamp: new Date().toISOString()

        };

    }

}

export default DebugCollector;