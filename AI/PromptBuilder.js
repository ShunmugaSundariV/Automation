class PromptBuilder {

    static build(data) {

        return `

You are a Playwright Automation Expert.

Test Name:
${data.testName}

Error:
${data.errorMessage}

Current URL:
${data.pageUrl}

Screenshot:
${data.screenshotPath}

Please explain:

1. Root Cause
2. Why it failed
3. Fix
4. Updated Playwright code
5. Best Practice

`;

    }

}

export default PromptBuilder;