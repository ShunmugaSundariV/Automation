import fs from 'fs';
import path from 'path';

class ConfigReader {

    // Path of config.json
    static configPath = path.resolve('Resource', 'config.json');

    // Check config file exists before reading
    static config = (() => {

        if (!fs.existsSync(ConfigReader.configPath)) {

            throw new Error(
                "Configuration Error: config.json file not found at " 
                + ConfigReader.configPath
            );

        }

        return JSON.parse(
            fs.readFileSync(
                ConfigReader.configPath,
                'utf8'
            )
        );

    })();


    /**
     * Validate mandatory configuration
     */
    static validateConfig() {

        const requiredKeys = [
            'browser',
            'headless',
            'baseURL',
            'timeout'
        ];

        for (const key of requiredKeys) {

            if (!(key in this.config)) {

                throw new Error(
                    `Configuration Error: '${key}' is missing in config.json`
                );

            }
        }
    }


    static getBrowser() {
        return this.config.browser;
    }


    static getHeadless() {
        return this.config.headless;
    }


    static getBaseURL() {
        return this.config.baseURL;
    }


    static getTimeout() {
        return Number(this.config.timeout);
    }


    static getUsername() {
        return this.config.username;
    }


    static getPassword() {
        return this.config.password;
    }

    static getInvalidUsername() {
        return this.config.invalidUsername;
    }  
         
    static getInvalidPassword() {
        return this.config.invalidPassword;
    }   

    static getFirstName() {
        return this.config.firstName;
    }


    static getLastName() {
        return this.config.lastName;
    }


    static getPostalCode() {
        return this.config.postalCode;
    }


    static getMCPConfig() {
        return this.config.mcp;
    }


    static getAIConfig() {
        return this.config.ai;
    }

}


// Validate configuration during framework startup
ConfigReader.validateConfig();


export default ConfigReader;