/**
 * Mocha root hook plugin for shared ChromeDriver.
 * Loaded via --require in .mocharc.js.
 * Uses mochaHooks (mocha v8+, available in mocha v11).
 */
const { Builder } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

exports.mochaHooks = {
  beforeAll: async function () {
    if (!global.__sharedTestDriver) {
      const options = new chrome.Options();
      options.addArguments('--headless=new');
      options.addArguments('--no-sandbox');
      options.addArguments('--disable-dev-shm-usage');
      options.addArguments('--disable-gpu');
      options.addArguments('--window-size=1280,720');

      global.__sharedTestDriver = await new Builder()
        .forBrowser('chrome')
        .setChromeOptions(options)
        .build();
    }
  },
  afterAll: async function () {
    if (global.__sharedTestDriver) {
      try { await global.__sharedTestDriver.quit(); } catch { /* ignore */ }
      delete global.__sharedTestDriver;
    }
  }
};
