const { Builder } = require("selenium-webdriver");
const assert = require("node:assert/strict");

describe("Open Google", function () {
it("Should open Google homepage", async function () {
const driver = await new Builder().forBrowser("chrome").build();
await driver.get("https://www.saucedemo.com/");
let username = await driver.findElement({ id: "user-name" });
let password = await driver.findElement({ id: "password" });
let loginButton = await driver.findElement({ id: "login-button" });

await username.sendKeys("standard_user");
await password.sendKeys("secret_sauce");
await loginButton.click();

let title = await driver.getTitle();
console.log(title);
assert.strictEqual(title, "Swag Labs");

await driver.quit();
});
});