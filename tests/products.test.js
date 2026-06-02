const { expect } = require('chai');
const { createDriver, BASE_URL, TEST_TIMEOUT, By, until, saveScreenshot, dismissAlert } = require('./setup');
const HomePage = require('./pages/HomePage');
const LoginPage = require('./pages/LoginPage');
const AdminDashboard = require('./pages/AdminDashboard');

describe('Productos - CRUD y Visualización', function () {
  this.timeout(TEST_TIMEOUT);

  // ===== Test 1: Admin inventory =====
  it('Debe mostrar el panel de administración con inventario', async function () {
    const driver = await createDriver();
    try {
      const loginPage = new LoginPage(driver);
      const adminDashboard = new AdminDashboard(driver);

      await driver.get(BASE_URL);
      await loginPage.loginAs('cesafrapu@gmail.com', '12345');
      await driver.sleep(1500);

      const adminVisible = await adminDashboard.isVisible();
      expect(adminVisible).to.be.true;

      const table = await driver.findElement(By.id('productos-table'));
      expect(await table.isDisplayed()).to.be.true;

      const rows = await driver.findElements(By.css('#productos-table tbody tr'));
      expect(rows.length).to.be.greaterThan(0);
    } finally {
      await driver.quit();
    }
  });

  // ===== Test 2: Dashboard stats =====
  it('Debe mostrar las estadísticas del dashboard', async function () {
    const driver = await createDriver();
    try {
      const loginPage = new LoginPage(driver);

      await driver.get(BASE_URL);
      await loginPage.loginAs('cesafrapu@gmail.com', '12345');
      await driver.sleep(1500);

      const ventasEl = await driver.findElement(By.id('stat-ventas'));
      const pedidosEl = await driver.findElement(By.id('stat-pedidos'));
      const alertasEl = await driver.findElement(By.id('stat-alertas'));

      expect(await ventasEl.isDisplayed()).to.be.true;
      expect(await pedidosEl.isDisplayed()).to.be.true;
      expect(await alertasEl.isDisplayed()).to.be.true;
    } finally {
      await driver.quit();
    }
  });

  // ===== Test 3: Open create modal =====
  it('Debe abrir el modal para crear un nuevo producto', async function () {
    const driver = await createDriver();
    try {
      const loginPage = new LoginPage(driver);
      const adminDashboard = new AdminDashboard(driver);

      await driver.get(BASE_URL);
      await loginPage.loginAs('cesafrapu@gmail.com', '12345');
      await driver.sleep(1500);

      await adminDashboard.openNewProductModal();

      const modal = await driver.findElement(By.id('modal-crear-producto'));
      expect(await modal.isDisplayed()).to.be.true;

      await adminDashboard.closeNewProductModal();
    } finally {
      await driver.quit();
    }
  });

  // ===== Test 4: Create product =====
  it('Debe crear un producto nuevo correctamente', async function () {
    const driver = await createDriver();
    try {
      const loginPage = new LoginPage(driver);
      const adminDashboard = new AdminDashboard(driver);

      await driver.get(BASE_URL);
      await loginPage.loginAs('cesafrapu@gmail.com', '12345');
      await driver.sleep(1500);

      await adminDashboard.createProduct('Producto Test Selenium', 'TestBrand', '999', '10');

      const alertText = await dismissAlert(driver);
      expect(alertText).to.equal('OK');

      await driver.sleep(1000);

      const table = await driver.findElement(By.id('productos-table'));
      const tableText = await table.getText();
      expect(tableText).to.include('Producto Test Selenium');
    } finally {
      await driver.quit();
    }
  });

  // ===== Test 5: Open edit modal =====
  it('Debe abrir el editor de producto existente', async function () {
    const driver = await createDriver();
    try {
      const loginPage = new LoginPage(driver);
      const adminDashboard = new AdminDashboard(driver);

      await driver.get(BASE_URL);
      await loginPage.loginAs('cesafrapu@gmail.com', '12345');
      await driver.sleep(1500);

      await adminDashboard.openFirstEditModal();

      const modal = await driver.findElement(By.id('modal-editar-producto'));
      expect(await modal.isDisplayed()).to.be.true;

      await adminDashboard.closeEditProductModal();
    } finally {
      await driver.quit();
    }
  });

  // ===== Test 6: Public catalog =====
  it('Debe mostrar productos en el catálogo público', async function () {
    const driver = await createDriver();
    try {
      const homePage = new HomePage(driver);

      await homePage.open();

      const catalogo = await driver.findElement(By.id('catalogo'));
      const cards = await catalogo.findElements(By.css('.card'));
      expect(cards.length).to.be.greaterThan(0);
    } finally {
      await driver.quit();
    }
  });

  // ===== Test 7: Search filter =====
  it('Debe filtrar productos por búsqueda', async function () {
    const driver = await createDriver();
    try {
      const homePage = new HomePage(driver);

      await homePage.open();
      await homePage.searchFor('Freno');

      await driver.sleep(800);

      const catalogo = await driver.findElement(By.id('catalogo'));
      const cards = await catalogo.findElements(By.css('.card'));
      expect(cards.length).to.be.greaterThan(0);
    } finally {
      await driver.quit();
    }
  });
});