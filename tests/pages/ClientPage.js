const { By, until } = require('selenium-webdriver');

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

class ClientPage {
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
    await this.driver.sleep(300);
  }

  async loginAsCliente(email, password) {
    await this.open();
    const loginBtn = await this.driver.findElement(
      By.xpath("//button[contains(text(), 'Iniciar Sesión')]")
    );
    await loginBtn.click();
    await this.driver.sleep(600);
    await this.waitAndFind(By.id('modal-login'));
    const emailEl = await this.waitAndFind(By.id('login-email'));
    await emailEl.clear();
    await emailEl.sendKeys(email);
    const passEl = await this.waitAndFind(By.id('login-pass'));
    await passEl.clear();
    await passEl.sendKeys(password);
    await this.driver.findElement(By.xpath("//button[contains(text(), 'INGRESAR')]")).click();
    await this.driver.sleep(1500);
  }

  async agregarAlCarrito(index = 0) {
    const cards = await this.driver.findElements(By.css('#catalogo .card'));
    if (cards.length === 0) throw new Error('No hay productos en el catálogo');
    const btn = await cards[index].findElement(By.css('.btn-highlight'));
    await btn.click();
    await this.driver.sleep(500);
  }

  async getCartCount() {
    const el = await this.waitAndFind(By.id('cart-counter'));
    return parseInt(await el.getText());
  }

  async abrirCarrito() {
    const btn = await this.driver.findElement(
      By.css('button[onclick="verCarrito()"]')
    );
    await btn.click();
    await this.driver.sleep(600);
    await this.waitAndFind(By.id('modal-carrito'));
  }

  async pagar() {
    const payBtn = await this.waitAndFind(By.id('btn-pagar'));
    await payBtn.click();
    await this.driver.sleep(3000);
    try {
      await this.waitAndFind(By.id('modal-ticket'), 5000);
    } catch {
      // ticket may take time
    }
    await this.driver.sleep(500);
  }

  async getTicketTotal() {
    const el = await this.waitAndFind(By.id('ticket-total'));
    return await el.getText();
  }

  async cerrarTicket() {
    const closeBtns = await this.driver.findElements(By.css('#modal-ticket .close-btn'));
    if (closeBtns.length > 0) {
      await closeBtns[0].click();
    } else {
      const buttons = await this.driver.findElements(By.css('#modal-ticket button'));
      if (buttons.length > 0) await buttons[0].click();
    }
    await this.driver.sleep(500);
  }

  async verHistorial() {
    const btn = await this.driver.findElement(
      By.css('button[onclick="verMisPedidos()"]')
    );
    await btn.click();
    await this.driver.sleep(1000);
    await this.waitAndFind(By.id('view-orders'));
  }

  async getHistorialCount() {
    const container = await this.waitAndFind(By.id('orders-list'));
    const cards = await container.findElements(By.css('.order-card'));
    return cards.length;
  }

  async getMenuClienteVisible() {
    const el = await this.waitAndFind(By.id('menu-cliente'));
    return el.isDisplayed();
  }
}

module.exports = ClientPage;
