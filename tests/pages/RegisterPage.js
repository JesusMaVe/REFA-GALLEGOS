const { By, until } = require('selenium-webdriver');

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

class RegisterPage {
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
      By.xpath("//button[contains(text(), 'Crear Cuenta')]")
    );
    await btn.click();
    await this.driver.sleep(600);
    await this.waitAndFind(By.id('modal-registro'));
  }

  async registerAs(nombre, email, password) {
    await this.open();
    await (await this.waitAndFind(By.id('reg-nombre'))).sendKeys(nombre);
    await (await this.waitAndFind(By.id('reg-email'))).sendKeys(email);
    await (await this.waitAndFind(By.id('reg-pass'))).sendKeys(password);
    await this.driver.findElement(By.xpath("//button[contains(text(), 'REGISTRARME')]")).click();
    await this.driver.sleep(400);
  }
}

module.exports = RegisterPage;