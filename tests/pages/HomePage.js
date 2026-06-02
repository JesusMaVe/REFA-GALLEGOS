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
    // Navegar a about:blank primero para limpiar el DOM
    await this.driver.get('about:blank');
    await this.driver.sleep(200);
    // Limpiar localStorage y cargar la app
    await this.driver.get(BASE_URL);
    // Limpiar session del navegador
    await this.driver.executeScript('localStorage.clear();');
    // Recargar para estado limpio
    await this.driver.get(BASE_URL);
    await this.waitAndFind(By.css('.logo'));
    await this.driver.sleep(500);
    // Esperar a que la navbar guest sea visible (no autenticado)
    await this.waitAndFind(By.id('menu-guest'));
  }

  async searchFor(term) {
    const input = await this.waitAndFind(By.id('buscador'));
    await input.clear();
    await input.sendKeys(term);
    await this.driver.sleep(600);
  }
}

module.exports = HomePage;