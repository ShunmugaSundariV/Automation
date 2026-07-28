class Logger {

    static info(message) {

        console.log(`ℹ️  INFO  : ${message}`);

    }

    static step(message) {

        console.log(`➡️  STEP  : ${message}`);

    }

    static pass(message) {

        console.log(`✅ PASS  : ${message}`);

    }

    static fail(message) {

        console.log(`❌ FAIL  : ${message}`);

    }

    static warning(message) {

        console.log(`⚠️ WARNING : ${message}`);

    }

    static start(testName) {

        console.log("");
        console.log("======================================================");
        console.log(`🚀 TEST STARTED : ${testName}`);
        console.log("======================================================");

    }

    static end(testName) {

        console.log("======================================================");
        console.log(`🏁 TEST COMPLETED : ${testName}`);
        console.log("======================================================");
        console.log("");

    }

}

export default Logger;