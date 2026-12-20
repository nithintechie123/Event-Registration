
const { Builder, By, Browser } = require("selenium-webdriver");

const assert = require("node:assert/strict");

async function testCalculator() {

    let driver = await new Builder()
        .forBrowser(Browser.CHROME)
        .build();

    try {
        const filePath =
            "file:///D:/MCA%20SEM%203/Devops%20Lab/Event%20Registration/SeleniumLab/calc.html";

        await driver.get(filePath);

        await driver.findElement(By.id("num1")).sendKeys("20");
        await driver.findElement(By.id("num2")).sendKeys("10");

        // Addition
        await driver.findElement(By.id("add")).click();
        let result = await driver.findElement(By.id("result")).getText();
        assert.equal(result, "Result: 30");
        console.log("Addition Test: PASS");

        // Subtraction
        await driver.findElement(By.id("subtract")).click();
        result = await driver.findElement(By.id("result")).getText();
        assert.equal(result, "Result: 10");
        console.log("Subtraction Test: PASS");

        // Multiplication
        await driver.findElement(By.id("multiply")).click();
        result = await driver.findElement(By.id("result")).getText();
        assert.equal(result, "Result: 200");
        console.log("Multiplication Test: PASS");

        // Division
        await driver.findElement(By.id("divide")).click();
        result = await driver.findElement(By.id("result")).getText();
        assert.equal(result, "Result: 2");
        console.log("Division Test: PASS");

        console.log("\nAll calculator tests passed!");

    } catch (error) {
        console.log("Test Failed:", error.message);
        throw error;
    } finally {
        await driver.quit();
    }
}

testCalculator();
