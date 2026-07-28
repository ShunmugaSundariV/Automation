import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import dotenv from "dotenv";
import OpenAI from "openai";

// Load .env file
dotenv.config();

// ----------------------------------
// Verify API Key
// ----------------------------------

console.log("====================================");
console.log(
    "OPENAI_API_KEY:",
    process.env.OPENAI_API_KEY ? "Loaded ✅" : "Not Loaded ❌"
);
console.log("====================================");

// ----------------------------------
// OpenAI Client
// ----------------------------------

const openAI = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

// ----------------------------------
// MCP Server Creation
// ----------------------------------

const server = new McpServer({
    name: "playwright-debug-server",
    version: "1.0.0"
});

// ----------------------------------
// MCP Tool
// ----------------------------------

server.tool(
    "analyze_test_failure",
    {
        testName: z.string(),
        error: z.string(),
        screenshot: z.string(),
        url: z.string()
    },

    async ({ testName, error, screenshot, url }) => {

        const prompt = `
You are a Senior Playwright Automation Engineer.

Analyze the failed automation test.

----------------------------------------
Test Name:
${testName}

Error:
${error}

URL:
${url}

Screenshot:
${screenshot}

----------------------------------------

Provide:

1. Root Cause

2. Possible Reasons

3. Playwright Best Practice

4. Updated Code Fix

5. Prevention Tips
`;

        try {

            console.log("====================================");
            console.log("Calling OpenAI...");
            console.log("Test Name:", testName);
            console.log("====================================");

            const completion =
                await openAI.chat.completions.create({

                    model: "gpt-4.1-mini",

                    messages: [
                        {
                            role: "system",
                            content:
                                "You are a senior Playwright automation debugging expert."
                        },
                        {
                            role: "user",
                            content: prompt
                        }
                    ]
                });

            const aiResponse =
                completion.choices[0].message.content;

            console.log("====================================");
            console.log("AI Response Received");
            console.log("====================================");
            console.log(aiResponse);

            return {

                content: [
                    {
                        type: "text",
                        text: aiResponse
                    }
                ]
            };

        } catch (error) {

            console.error("====================================");
            console.error("OpenAI Error");
            console.error("====================================");
            console.error(error);

            return {

                content: [
                    {
                        type: "text",
                        text: `AI Analysis Failed

${error.message}`
                    }
                ]
            };
        }
    }
);

// ----------------------------------
// Start MCP Server
// ----------------------------------

const transport = new StdioServerTransport();

await server.connect(transport);

console.log("====================================");
console.log("Playwright MCP Server Started 🚀");
console.log("====================================");