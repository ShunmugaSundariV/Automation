class AIClient {

    static async ask(prompt) {

        console.log("Prompt Sent To AI");

        console.log(prompt);

        return `
Possible reason:

Locator not found.

Recommendation:

Use waitFor() before click().

`;

    }

}

export default AIClient;