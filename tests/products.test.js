const { expect } = require('chai');
const { getSharedDriver, BASE_URL, TEST_TIMEOUT, By, until, dismissAlert } = require('./setup');
const HomePage = require('./pages/HomePage');
const LoginPage = require('./pages/LoginPage');
const AdminDashboard = require('./pages/AdminDashboard');

const { loginViaAPI } = require('./setup');

/** Navigate to admin view (session must already exist in localStorage) */
async function navigateToAdmin(driver) {
  await driver.get(BASE_URL);
  // Wait for admin view to become visible (session is detected on page load)
  await driver.wait(until.elementLocated(By.id('view-admin')), 5000);
  // The view-admin element exists in DOM but is hidden; wait for it to become visible
  const adminView = await driver.findElement(By.id('view-admin'));
  await driver.wait(until.elementIsVisible(adminView), 5000);
  // Wait for table data to load
  await driver.wait(until.elementLocated(By.css('#productos-table tbody tr')), 5000);
}

describe('Productos - CRUD y Visualización', function () {
  this.timeout(TEST_TIMEOUT);
  let driver;
  let adminDashboard;

  before(async function () {
    driver = await getSharedDriver();
    adminDashboard = new AdminDashboard(driver);
    // Login once via API (no UI interaction)
    await loginViaAPI(driver, 'cesafrapu@gmail.com', '12345');
  });

  // ===== Test 1: Admin inventory =====
  it('Debe mostrar el panel de administración con inventario', async function () {
    await navigateToAdmin(driver);

    const adminVisible = await adminDashboard.isVisible();
    expect(adminVisible).to.be.true;

    const table = await driver.findElement(By.id('productos-table'));
    expect(await table.isDisplayed()).to.be.true;

    const rows = await driver.findElements(By.css('#productos-table tbody tr'));
    expect(rows.length).to.be.greaterThan(0);
  });

  // ===== Test 2: Dashboard stats =====
  it('Debe mostrar las estadísticas del dashboard', async function () {
    await navigateToAdmin(driver);

    const ventasEl = await driver.findElement(By.id('stat-ventas'));
    const pedidosEl = await driver.findElement(By.id('stat-pedidos'));
    const alertasEl = await driver.findElement(By.id('stat-alertas'));

    expect(await ventasEl.isDisplayed()).to.be.true;
    expect(await pedidosEl.isDisplayed()).to.be.true;
    expect(await alertasEl.isDisplayed()).to.be.true;
  });

  // ===== Test 3: Open create modal =====
  it('Debe abrir el modal para crear un nuevo producto', async function () {
    await navigateToAdmin(driver);

    await adminDashboard.openNewProductModal();

    const modal = await driver.findElement(By.id('modal-crear-producto'));
    expect(await modal.isDisplayed()).to.be.true;

    await adminDashboard.closeNewProductModal();
  });

  // ===== Test 4: Create product =====
  it('Debe crear un producto nuevo correctamente', async function () {
    await navigateToAdmin(driver);

    await adminDashboard.createProduct('Producto Test Selenium', 'TestBrand', '999', '10');

    const alertText = await dismissAlert(driver);
    expect(alertText).to.equal('OK');

    await driver.sleep(150);

    const table = await driver.findElement(By.id('productos-table'));
    const tableText = await table.getText();
    expect(tableText).to.include('Producto Test Selenium');
  });

  // ===== Test 5: Open edit modal =====
  it('Debe abrir el editor de producto existente', async function () {
    await navigateToAdmin(driver);

    await adminDashboard.openFirstEditModal();

    const modal = await driver.findElement(By.id('modal-editar-producto'));
    expect(await modal.isDisplayed()).to.be.true;

    await adminDashboard.closeEditProductModal();
  });

  // ===== Test 6: Public catalog =====
  it('Debe mostrar productos en el catálogo público', async function () {
    const homePage = new HomePage(driver);

    await homePage.open();

    const catalogo = await driver.findElement(By.id('catalogo'));
    const cards = await catalogo.findElements(By.css('.card'));
    expect(cards.length).to.be.greaterThan(0);
  });

  // ===== Test 7: Search filter =====
  it('Debe filtrar productos por búsqueda', async function () {
    const homePage = new HomePage(driver);

    await homePage.open();
    await homePage.searchFor('Freno');

    await driver.sleep(100);

    const catalogo = await driver.findElement(By.id('catalogo'));
    const cards = await catalogo.findElements(By.css('.card'));
    expect(cards.length).to.be.greaterThan(0);
  });
});