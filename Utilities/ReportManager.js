import Logger from "./Logger.js";

class ReportManager {

    /**
     * Test Started
     */
    static startTest(testName) {

        Logger.start(testName);

    }

    /**
     * Test Completed
     */
    static endTest(testName) {

        Logger.end(testName);

    }

    /**
     * Information
     */
    static info(message) {

        Logger.info(message);

    }

    /**
     * Test Step
     */
    static step(message) {

        Logger.step(message);

    }

    /**
     * Pass
     */
    static pass(message) {

        Logger.pass(message);

    }

    /**
     * Warning
     */
    static warning(message) {

        Logger.warning(message);

    }

    /**
     * Failure
     */
    static fail(message) {

        Logger.fail(message);

    }

}

export default ReportManager;