const { By, until } = require('selenium-webdriver');

class AdminDashboard {
  constructor(driver) {
    this.driver = driver;
  }

  async waitAndFind(locator, timeout = 10000) {
    const el = await this.driver.wait(until.elementLocated(locator), timeout);
    await this.driver.wait(until.elementIsVisible(el), timeout);
    return el;
  }

  async isVisible() {
    const el = await this.waitAndFind(By.id('view-admin'));
    return el.isDisplayed();
  }

  async openNewProductModal() {
    await this.driver.executeScript("abrirModal('modal-crear-producto')");
    await this.waitAndFind(By.id('modal-crear-producto'));
  }

  async createProduct(nombre, marca, precio, stock) {
    await this.openNewProductModal();
    await (await this.waitAndFind(By.id('new-nombre'))).sendKeys(nombre);
    await (await this.waitAndFind(By.id('new-marca'))).sendKeys(marca);
    await (await this.waitAndFind(By.id('new-precio'))).sendKeys(String(precio));
    await (await this.waitAndFind(By.id('new-stock'))).sendKeys(String(stock));
    await this.driver.findElement(By.xpath("//button[contains(text(), 'GUARDAR')]")).click();
    await this.driver.sleep(100);
  }

  async openFirstEditModal() {
    const editBtns = await this.driver.wait(until.elementLocated(By.css('.btn-edit')), 5000);
    const buttons = await this.driver.findElements(By.css('.btn-edit'));
    if (buttons.length > 0) {
      await buttons[0].click();
      await this.waitAndFind(By.id('modal-editar-producto'));
    }
  }

  async closeNewProductModal() {
    await this.driver.findElement(By.css('#modal-crear-producto .close-btn')).click();
    await this.driver.sleep(100);
  }

  async closeEditProductModal() {
    await this.driver.findElement(By.css('#modal-editar-producto .close-btn')).click();
    await this.driver.sleep(100);
  }

  async isMenuAdminVisible() {
    const el = await this.waitAndFind(By.id('menu-admin'));
    return el.isDisplayed();
  }
}

module.exports = AdminDashboard;