
const { Builder, Browser } = require("selenium-webdriver");

async function testBrowser() {
    // Launch Google Chrome
    let driver = await new Builder()
        .forBrowser(Browser.CHROME)
        .build();

    try {
        // Open Google website
        await driver.get("https://www.google.com");

        // Get webpage title
        let title = await driver.getTitle();

        console.log("Page Title:", title);

        // Get current URL
        let url = await driver.getCurrentUrl();

        console.log("Current URL:", url);

    } finally {
        // Close browser
        await driver.quit();
    }
}

testBrowser();
