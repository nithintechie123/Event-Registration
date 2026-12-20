
const { Builder, By, Browser, until } = require("selenium-webdriver");
const assert = require("node:assert/strict");

async function testEventRegistration() {
    const driver = await new Builder()
        .forBrowser(Browser.CHROME)
        .build();

    try {
        // Open the Kubernetes-hosted application
        await driver.get("http://localhost:30081");

        await driver.wait(
            until.elementLocated(By.id("registrationForm")),
            10000
        );

        console.log("Application opened successfully.");

        // Test Case 1: Successful Registration
        await driver.findElement(By.id("name")).sendKeys("Nithin Kumar");
        await driver.findElement(By.id("email")).sendKeys("nithin@example.com");
        await driver.findElement(By.id("phone")).sendKeys("9876543210");
        await driver.findElement(By.id("eventDate")).sendKeys("12/25/2026");

        await driver.findElement(By.id("event")).sendKeys("Hackathon");

        await driver.findElement(
            By.css('#registrationForm button[type="submit"]')
        ).click();

        let message = await driver.findElement(By.id("message")).getText();

        assert.equal(
            message,
            "Registration Successful! Welcome Nithin Kumar"
        );

        console.log("Test Case 1: Successful Registration - PASS");

        // Test Case 2: Verify Form Reset
        let nameValue = await driver.findElement(By.id("name")).getAttribute("value");

        assert.equal(nameValue, "");

        console.log("Test Case 2: Form Reset - PASS");

        // Test Case 3: Invalid Phone Number
        await driver.findElement(By.id("name")).sendKeys("Test User");
        await driver.findElement(By.id("email")).sendKeys("test@example.com");
        await driver.findElement(By.id("phone")).sendKeys("12345");
        await driver.findElement(By.id("eventDate")).sendKeys("12/26/2026");
        await driver.findElement(By.id("event")).sendKeys("Tech Fest");

        let formValid = await driver.findElement(By.id("registrationForm"))
            .getAttribute("class");

        let phoneValid = await driver.findElement(By.id("phone"))
            .getAttribute("validity");

        // Check browser's built-in validation
        let isPhoneValid = await driver.executeScript(
            "return document.getElementById('phone').checkValidity();"
        );

        assert.equal(isPhoneValid, false);

        console.log("Test Case 3: Invalid Phone Number - PASS");

        // Test Case 4: Missing Required Field
        await driver.findElement(By.id("phone")).clear();

        let isFormValid = await driver.executeScript(
            "return document.getElementById('registrationForm').checkValidity();"
        );

        assert.equal(isFormValid, false);

        console.log("Test Case 4: Missing Required Field - PASS");

        console.log("\nAll Selenium test cases completed successfully!");

    } catch (error) {
        console.log("Test Failed:", error.message);
        throw error;

    } finally {
        await driver.quit();
    }
}

testEventRegistration();
