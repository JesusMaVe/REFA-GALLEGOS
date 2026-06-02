const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

const BASE_URL = process.env.BASE_URL || 'http://127.0.0.1:3000';
const TEST_TIMEOUT = 30000;

async function createDriver() {
  const options = new chrome.Options();
  options.addArguments('--headless=new');
  options.addArguments('--no-sandbox');
  options.addArguments('--disable-dev-shm-usage');
  options.addArguments('--disable-gpu');
  options.addArguments('--window-size=1280,720');

  try {
    const driver = await new Builder()
      .forBrowser('chrome')
      .setChromeOptions(options)
      .build();
    return driver;
  } catch (err) {
    throw new Error(`Failed to create WebDriver session: ${err.message}`);
  }
}

async function waitAndFind(driver, locator, timeout = 10000) {
  let attempts = 0;
  const maxRetries = 2;
  while (attempts <= maxRetries) {
    try {
      const element = await driver.wait(until.elementLocated(locator), timeout);
      await driver.wait(until.elementIsVisible(element), timeout);
      return element;
    } catch (err) {
      if (attempts === maxRetries) throw err;
      attempts++;
      await driver.sleep(1000);
    }
  }
}

async function typeText(driver, locator, text) {
  const element = await waitAndFind(driver, locator);
  await element.clear();
  await element.sendKeys(text);
  return element;
}

async function saveScreenshot(driver, testName) {
  const fs = require('fs');
  const path = require('path');
  const screenshotsDir = path.join(__dirname, 'screenshots');

  if (!fs.existsSync(screenshotsDir)) {
    fs.mkdirSync(screenshotsDir, { recursive: true });
  }

  const timestamp = Date.now();
  const filename = `${timestamp}-${testName.replace(/\s+/g, '_')}.png`;
  const filepath = path.join(screenshotsDir, filename);

  const image = await driver.takeScreenshot();
  fs.writeFileSync(filepath, image, 'base64');

  return filepath;
}

async function dismissAlert(driver, timeout = 5000) {
  try {
    await driver.wait(until.alertIsPresent(), timeout);
    const alert = await driver.switchTo().alert();
    const text = await alert.getText();
    await alert.accept();
    return text;
  } catch {
    return null;
  }
}

module.exports = {
  BASE_URL,
  TEST_TIMEOUT,
  createDriver,
  waitAndFind,
  typeText,
  saveScreenshot,
  dismissAlert,
  By,
  until,
};