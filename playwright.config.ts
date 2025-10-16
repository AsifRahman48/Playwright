import { defineConfig } from "@playwright/test";
import { config } from "dotenv";

config({ path: ".env.stage" });

export default defineConfig({
    testDir: 'src/tests',
    fullyParallel: true,
    workers: 1,
    reporter: [['html']],
    expect: {
        timeout: 7000
    },

    // Default settings for all tests
    use: {
        baseURL: process.env.BASE_URL,
        screenshot: "on",
        video: "on",
        viewport: { height: 500, width: 700 },
        headless: false,
        browserName: "firefox"
    },

    // Define multiple projects
    projects: [
        {
            name: 'Default-Firefox',
            use: {
                browserName: 'firefox',
            },
        },
        {
            name: 'Visual',
            use: {
                baseURL: process.env.BASE_URL,
                screenshot: "only-on-failure",
                video: "retain-on-failure",
                headless: false,
                browserName: "chromium"
            },
        },
    ]
});
