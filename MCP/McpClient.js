import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";


class McpClient {


    static async analyze(debugData) {


        console.log(
            "Sending data to MCP..."
        );


        console.log(debugData);



        const transport = new StdioClientTransport({

            command: "node",

            args: [
                "MCP/McpServer.js"
            ]

        });



        const client = new Client({

            name: "playwright-test-client",

            version: "1.0.0"

        });



        try {


            await client.connect(
                transport
            );


            const response =
                await client.callTool({

                    name:
                    "analyze_test_failure",


                    arguments: {


                        testName:
                        debugData.testName,


                        error:
                        debugData.error,


                        screenshot:
                        debugData.screenshot,


                        url:
                        debugData.url

                    }

                });



            console.log(
                "========== AI DEBUG RESPONSE =========="
            );


            console.log(
                response.content[0].text
            );


            console.log(
                "======================================="
            );



            return response;


        }

        catch(error) {


            console.log(
                "MCP Client Error:",
                error.message
            );


        }


    }


}


export default McpClient;