const { Builder, By } = require("selenium-webdriver");
const assert = require("node:assert/strict");
const chrome = require("selenium-webdriver/chrome");

describe("Belajar Bareng Automation Test Suite", function () {
  let driver;

  // 1. HOOK: before
  before(function () {
    console.log("Starting Belajar Bareng Automation Test...");
  });

  // 2. HOOK: after
  after(function () {
    console.log("Belajar Bareng Automation Test completed.");
  });

  // 3. HOOK: beforeEach
  beforeEach(async function () {
    let options = new chrome.Options();
    options.addArguments("--headless");
    options.addArguments("--log-level=3");

    driver = await new Builder()
      .forBrowser("chrome")
      .setChromeOptions(options)
      .build();

    // Membuka URL utama di awal setiap skenario
    await driver.get("https://belajar-bareng.onrender.com/");
  });

  // 4. HOOK: afterEach
  afterEach(async function () {
    if (driver) {
      await driver.quit();
    }
  });

  // --- SKENARIO TEST ---

  // Skenario 1: Login Positif
  it("[Sanity] Should login successfully with valid credentials", async function () {
    this.timeout(60000);

    let loginUsername = await driver.findElement(By.xpath("//input[@placeholder='Username']"));
    let loginPassword = await driver.findElement(By.xpath("//input[@placeholder='Password']"));
    let loginButton = await driver.findElement(By.xpath("//button[contains(text(),'Sign in')]"));

    await loginUsername.sendKeys("admin");
    await loginPassword.sendKeys("admin");
    await loginButton.click();

    await driver.sleep(2000);

    let addButton = await driver.findElement(By.xpath("//*[@data-testid='add-button']"));
    let isDisplayed = await addButton.isDisplayed();

    assert.strictEqual(isDisplayed, true);
  });

  // Skenario 2: Login Negatif
  it("[Sanity] Should fail to login with invalid credentials", async function () {
    this.timeout(60000);

    let loginUsername = await driver.findElement(By.xpath("//input[@placeholder='Username']"));
    let loginPassword = await driver.findElement(By.xpath("//input[@placeholder='Password']"));
    let loginButton = await driver.findElement(By.xpath("//button[contains(text(),'Sign in')]"));

    await loginUsername.sendKeys("wronguser");
    await loginPassword.sendKeys("wrongpass");
    await loginButton.click();

    await driver.sleep(1500);

    // Memastikan tombol Sign in masih tampil (tetap di halaman login)
    let isStillOnLogin = await loginButton.isDisplayed();
    assert.strictEqual(isStillOnLogin, true);
  });

  // Skenario 3: Add User Positif
  it("[Regression] Should login and add a new user successfully", async function () {
    this.timeout(60000);

    // Login
    await driver.findElement(By.xpath("//input[@placeholder='Username']")).sendKeys("admin");
    await driver.findElement(By.xpath("//input[@placeholder='Password']")).sendKeys("admin");
    await driver.findElement(By.xpath("//button[contains(text(),'Sign in')]")).click();

    await driver.sleep(2000);

    // Klik tombol 'Add +'
    let addButton = await driver.findElement(By.xpath("//*[@data-testid='add-button']"));
    await driver.executeScript("arguments[0].click();", addButton);

    await driver.sleep(1500);

    // Isi Form Add User
    let testName = "sandy";
    let testAge = "28";

    await driver.findElement(By.xpath("//input[@placeholder='Username']")).sendKeys(testName);
    await driver.findElement(By.xpath("//input[@placeholder='Age']")).sendKeys(testAge);

    let submitButton = await driver.findElement(By.xpath("//button[contains(text(),'Submit')]"));
    await driver.executeScript("arguments[0].click();", submitButton);

    await driver.sleep(2000);

    // Pindah ke List Users
    let listNavButton = await driver.findElement(By.xpath("//button[contains(text(),'List')]"));
    await driver.executeScript("arguments[0].click();", listNavButton);

    await driver.sleep(3000);

    // Assertion: Nama 'sandy' HARUS ADA di halaman List
    let pageSource = await driver.getPageSource();
    let isUserFound = pageSource.includes(testName);

    assert.strictEqual(isUserFound, true);
  });

  // Skenario 4: Add User Negatif (Age = 0)
  it("[Regression] Should fail or prevent adding a new user when age is 0", async function () {
    this.timeout(60000);

    // Login
    await driver.findElement(By.xpath("//input[@placeholder='Username']")).sendKeys("admin");
    await driver.findElement(By.xpath("//input[@placeholder='Password']")).sendKeys("admin");
    await driver.findElement(By.xpath("//button[contains(text(),'Sign in')]")).click();

    await driver.sleep(2000);

    // Klik tombol 'Add +'
    let addButton = await driver.findElement(By.xpath("//*[@data-testid='add-button']"));
    await driver.executeScript("arguments[0].click();", addButton);

    await driver.sleep(1500);

    // Isi Form Add User dengan Age 0
    let invalidName = "zeroage";
    let invalidAge = "0";

    await driver.findElement(By.xpath("//input[@placeholder='Username']")).sendKeys(invalidName);
    await driver.findElement(By.xpath("//input[@placeholder='Age']")).sendKeys(invalidAge);

    let submitButton = await driver.findElement(By.xpath("//button[contains(text(),'Submit')]"));
    await driver.executeScript("arguments[0].click();", submitButton);

    await driver.sleep(2000);

    // Pindah ke List Users
    let listNavButton = await driver.findElement(By.xpath("//button[contains(text(),'List')]"));
    await driver.executeScript("arguments[0].click();", listNavButton);

    await driver.sleep(3000);

    // Assertion: Nama 'zeroage' TIDAK BOLEH ADA di halaman List
    let pageSource = await driver.getPageSource();
    let isUserFound = pageSource.includes(invalidName);

    assert.strictEqual(isUserFound, false);
  });
});