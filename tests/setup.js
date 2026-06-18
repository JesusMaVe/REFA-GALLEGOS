const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

const BASE_URL = process.env.BASE_URL || 'http://127.0.0.1:3000';
const TEST_TIMEOUT = 30000;

/** Get the shared driver (created by mocha root hook in _global-hooks.js) */
async function getSharedDriver() {
  const driver = global.__sharedTestDriver;
  if (!driver) {
    throw new Error('Shared driver not initialized. Ensure _global-hooks.js is loaded via --require.');
  }
  return driver;
}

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

async function waitAndFind(driver, locator, timeout = 8000) {
  const element = await driver.wait(until.elementLocated(locator), timeout);
  await driver.wait(until.elementIsVisible(element), timeout);
  return element;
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

/** Login via API directly, bypassing UI. Stores session in localStorage and reloads. */
async function loginViaAPI(driver, email, password) {
  // Navigate to app origin first
  await driver.get(BASE_URL);

  // Make API call from browser context and store session
  const result = await driver.executeScript(`
    return fetch('/api/login', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({email: '${email}', password: '${password}'})
    }).then(r => r.json()).then(data => {
      if (data.token) {
        const usuario = { nombre: data.nombre, email: data.email, rol: data.rol, token: data.token };
        localStorage.setItem('user_session', JSON.stringify(usuario));
        return { success: true, rol: data.rol };
      }
      return { success: false, error: data.mensaje || 'Login failed' };
    }).catch(e => ({ success: false, error: e.message }));
  `);

  if (!result.success) {
    throw new Error('API login failed: ' + (result.error || 'unknown'));
  }

  // Reload to let the frontend detect the session
  await driver.get(BASE_URL);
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
  getSharedDriver,
  loginViaAPI,
  waitAndFind,
  typeText,
  saveScreenshot,
  dismissAlert,
  By,
  until,
};