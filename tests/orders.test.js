const { expect } = require('chai');
const { createDriver, BASE_URL, TEST_TIMEOUT, By, until, saveScreenshot, dismissAlert } = require('./setup');
const LoginPage = require('./pages/LoginPage');
const AdminDashboard = require('./pages/AdminDashboard');
const ClientPage = require('./pages/ClientPage');

describe('Pedidos - Dashboard Admin', function () {
  this.timeout(TEST_TIMEOUT);
  let driver;
  let loginPage;
  let adminDashboard;

  before(async function () {
    driver = await createDriver();
    loginPage = new LoginPage(driver);
    adminDashboard = new AdminDashboard(driver);

    await driver.get(BASE_URL);
    await loginPage.loginAs('cesafrapu@gmail.com', '12345');
    await driver.sleep(1500);
  });

  after(async function () {
    if (driver) await driver.quit();
  });

  afterEach(async function () {
    if (this.currentTest && this.currentTest.state === 'failed') {
      try {
        const testName = this.currentTest.title.replace(/\s+/g, '_');
        await saveScreenshot(driver, testName);
      } catch (err) {
        console.error('Screenshot capture failed:', err.message);
      }
    }
    await dismissAlert(driver);
  });

  it('Debe mostrar el dashboard de administrador con pedidos', async function () {
    const adminTable = await driver.findElement(By.id('admin-table'));
    expect(await adminTable.isDisplayed()).to.be.true;
  });

  it('Debe mostrar el menú de administrador al iniciar sesión como admin', async function () {
    const menuAdmin = await adminDashboard.isMenuAdminVisible();
    expect(menuAdmin).to.be.true;
  });

  it('Debe mostrar las estadísticas de análisis en el dashboard', async function () {
    const ventasEl = await driver.findElement(By.id('stat-ventas'));
    const pedidosEl = await driver.findElement(By.id('stat-pedidos'));
    const alertasEl = await driver.findElement(By.id('stat-alertas'));

    expect(await ventasEl.isDisplayed()).to.be.true;
    expect(await pedidosEl.isDisplayed()).to.be.true;
    expect(await alertasEl.isDisplayed()).to.be.true;

    const ventasText = await ventasEl.getText();
    expect(ventasText).to.match(/^\$[\d,.]+$/);
  });
});

describe('Pedidos - Flujo Cliente', function () {
  this.timeout(TEST_TIMEOUT);
  let driver;
  let clientPage;

  const testEmail = `cliente_test_${Date.now()}@correo.com`;
  const testPass = 'testpass123';

  before(async function () {
    driver = await createDriver();
    clientPage = new ClientPage(driver);

    // Registrar un nuevo cliente
    await clientPage.open();
    await driver.sleep(300);

    const registerBtn = await driver.findElement(
      By.xpath("//button[contains(text(), 'Crear Cuenta')]")
    );
    await registerBtn.click();
    await driver.sleep(600);
    await clientPage.waitAndFind(By.id('modal-registro'));

    await (await clientPage.waitAndFind(By.id('reg-nombre'))).sendKeys('Cliente Test');
    await (await clientPage.waitAndFind(By.id('reg-email'))).sendKeys(testEmail);
    await (await clientPage.waitAndFind(By.id('reg-pass'))).sendKeys(testPass);
    await driver.findElement(By.xpath("//button[contains(text(), 'REGISTRARME')]")).click();
    await driver.sleep(800);

    // Dismiss registration alert - it auto-opens login modal
    const alertText = await dismissAlert(driver);
    await driver.sleep(500);

    // Login modal is already open after registration
    // Just fill the login form
    await clientPage.waitAndFind(By.id('modal-login'));
    await (await clientPage.waitAndFind(By.id('login-email'))).sendKeys(testEmail);
    await (await clientPage.waitAndFind(By.id('login-pass'))).sendKeys(testPass);
    await driver.findElement(By.xpath("//button[contains(text(), 'INGRESAR')]")).click();
    await driver.sleep(2000);
  });

  after(async function () {
    if (driver) await driver.quit();
  });

  afterEach(async function () {
    if (this.currentTest && this.currentTest.state === 'failed') {
      try {
        const testName = this.currentTest.title.replace(/\s+/g, '_');
        await saveScreenshot(driver, testName);
      } catch (err) {
        console.error('Screenshot capture failed:', err.message);
      }
    }
    await dismissAlert(driver);
  });

  it('O-04: Debe agregar producto al carrito como cliente', async function () {
    // Verificar menú cliente visible
    const menuVisible = await clientPage.getMenuClienteVisible();
    expect(menuVisible).to.be.true;

    // Agregar producto al carrito
    const countBefore = await clientPage.getCartCount();
    await clientPage.agregarAlCarrito(0);
    const countAfter = await clientPage.getCartCount();
    expect(countAfter).to.be.greaterThan(countBefore);
  });

  it('O-05: Debe completar la compra y ver ticket', async function () {
    // Asegurar home view con productos cargados
    await clientPage.waitAndFind(By.id('view-home'));
    await driver.sleep(2000);

    // Esperar a que el catálogo tenga productos
    await driver.wait(until.elementLocated(By.css('#catalogo .card')), 10000);

    // Agregar otro producto
    const countBefore = await clientPage.getCartCount();
    await clientPage.agregarAlCarrito(1);
    const countAfter = await clientPage.getCartCount();
    expect(countAfter).to.be.greaterThan(countBefore);

    // Abrir carrito y pagar
    await clientPage.abrirCarrito();
    await clientPage.pagar();

    // Verificar que el ticket se muestra
    const ticketTotal = await clientPage.getTicketTotal();
    expect(ticketTotal).to.match(/^\$[\d,.]+$/);

    await clientPage.cerrarTicket();
  });

  it('O-06: Debe mostrar historial de pedidos del cliente', async function () {
    await clientPage.verHistorial();
    const count = await clientPage.getHistorialCount();
    expect(count).to.be.greaterThan(0);
  });
});