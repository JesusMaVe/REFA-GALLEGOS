const { By, until } = require('selenium-webdriver');

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

class LoginPage {
  constructor(driver) {
    this.driver = driver;
  }

  async waitAndFind(locator, timeout = 10000) {
    const el = await this.driver.wait(until.elementLocated(locator), timeout);
    await this.driver.wait(until.elementIsVisible(el), timeout);
    return el;
  }

  async open() {
    await this.driver.get('about:blank');
    await this.driver.sleep(200);
    await this.driver.get(BASE_URL);
    await this.driver.executeScript('localStorage.clear();');
    await this.driver.get(BASE_URL);
    await this.waitAndFind(By.css('.logo'));
    await this.waitAndFind(By.id('menu-guest'));
    await this.driver.sleep(300);

    const btn = await this.driver.findElement(
      By.xpath("//button[contains(text(), 'Iniciar Sesión')]")
    );
    await btn.click();
    await this.driver.sleep(600);
    await this.waitAndFind(By.id('modal-login'));
  }

  async loginAs(email, password) {
    await this.open();
    const emailEl = await this.waitAndFind(By.id('login-email'));
    await emailEl.clear();
    await emailEl.sendKeys(email);
    const passEl = await this.waitAndFind(By.id('login-pass'));
    await passEl.clear();
    await passEl.sendKeys(password);
    await this.driver.findElement(By.xpath("//button[contains(text(), 'INGRESAR')]")).click();
    await this.driver.sleep(1000);
  }
}

module.exports = LoginPage;