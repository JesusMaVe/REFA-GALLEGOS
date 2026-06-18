const { By, until } = require('selenium-webdriver');

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

class HomePage {
  constructor(driver) {
    this.driver = driver;
  }

  async waitAndFind(locator, timeout = 10000) {
    const el = await this.driver.wait(until.elementLocated(locator), timeout);
    await this.driver.wait(until.elementIsVisible(el), timeout);
    return el;
  }

  async open() {
    await this.driver.get(BASE_URL);
    await this.driver.executeScript('localStorage.clear();');
    await this.driver.get(BASE_URL);
    await this.waitAndFind(By.id('menu-guest'));
  }

  async searchFor(term) {
    const input = await this.waitAndFind(By.id('buscador'));
    await input.clear();
    await input.sendKeys(term);
    // Wait for filter results to render
    await this.driver.sleep(150);
  }
}

module.exports = HomePage;