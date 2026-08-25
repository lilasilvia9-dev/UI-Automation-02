const { Builder } = require("selenium-webdriver");
const assert = require("node:assert/strict");

describe("Belajar Bareng Automation Test", function () {
  it("Should login and add a new user successfully", async function () {
    this.timeout(30000);

    const driver = await new Builder().forBrowser("chrome").build();

    // 1. Buka website & Login
    await driver.get("https://belajar-bareng.onrender.com/");

    let loginUsername = await driver.findElement({ xpath: "//input[@placeholder='Username']" });
    let loginPassword = await driver.findElement({ xpath: "//input[@placeholder='Password']" });
    let loginButton = await driver.findElement({ xpath: "//button[contains(text(),'Sign in')]" });

    await loginUsername.sendKeys("admin");
    await loginPassword.sendKeys("admin");
    await loginButton.click();

    await driver.sleep(2000);

    // 2. Klik tombol 'Add +' di halaman List Users
    let addButton = await driver.findElement({ xpath: "//*[@data-testid='add-button']" });
    await driver.executeScript("arguments[0].click();", addButton);

    await driver.sleep(1500);

    // 3. Isi form Add Users dengan nama 'sandy' dan age '28'
    let addUsernameInput = await driver.findElement({ xpath: "//input[@placeholder='Username']" });
    let addAgeInput = await driver.findElement({ xpath: "//input[@placeholder='Age']" });
    let submitButton = await driver.findElement({ xpath: "//button[contains(text(),'Submit')]" });

    let testName = "sandy";
    let testAge = "28";

    await addUsernameInput.sendKeys(testName);
    await addAgeInput.sendKeys(testAge);

    // Klik Submit
    await driver.executeScript("arguments[0].click();", submitButton);
    await driver.sleep(2000);

    // 4. Pindah kembali ke Halaman List Users
    let listNavButton = await driver.findElement({ xpath: "//button[contains(text(),'List')]" });
    await driver.executeScript("arguments[0].click();", listNavButton);

    await driver.sleep(3000);

    // 5. Assertion Add User (Memeriksa keberadaan nama 'sandy' di halaman List)
    let pageSource = await driver.getPageSource();
    let isUserFound = pageSource.includes(testName);
    
    assert.strictEqual(isUserFound, true);

    await driver.quit();
  });
});