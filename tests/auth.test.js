const { expect } = require('chai');
const { createDriver, BASE_URL, TEST_TIMEOUT, By, until } = require('./setup');
const HomePage = require('./pages/HomePage');
const LoginPage = require('./pages/LoginPage');
const RegisterPage = require('./pages/RegisterPage');

describe('Autenticación - Registro e Inicio de Sesión', function () {
  this.timeout(TEST_TIMEOUT);

  // ===== Test 1: Landing page =====
  it('Debe mostrar la página principal con botones de login y registro', async function () {
    const driver = await createDriver();
    try {
      const homePage = new HomePage(driver);
      await homePage.open();

      const loginBtn = await driver.findElement(By.xpath("//button[contains(text(), 'Iniciar Sesión')]"));
      const registerBtn = await driver.findElement(By.xpath("//button[contains(text(), 'Crear Cuenta')]"));

      expect(await loginBtn.isDisplayed()).to.be.true;
      expect(await registerBtn.isDisplayed()).to.be.true;
    } finally {
      await driver.quit();
    }
  });

  // ===== Test 2: Registration =====
  it('Debe abrir el modal de registro y crear una nueva cuenta', async function () {
    const driver = await createDriver();
    try {
      const registerPage = new RegisterPage(driver);
      await registerPage.open();

      const modal = await driver.findElement(By.id('modal-registro'));
      expect(await modal.isDisplayed()).to.be.true;

      const email = `test_${Date.now()}@correo.com`;
      await registerPage.registerAs('Test Usuario', email, 'testpass123');

      await driver.sleep(600);
      let foundRegistrado = false;
      for (let i = 0; i < 5; i++) {
        try {
          const alert = await driver.switchTo().alert();
          const text = await alert.getText();
          await alert.accept();
          if (text === 'Registrado') {
            foundRegistrado = true;
            break;
          }
        } catch {
          break;
        }
        await driver.sleep(200);
      }
      expect(foundRegistrado, 'Alert "Registrado" debe aparecer').to.be.true;
    } finally {
      await driver.quit();
    }
  });

  // ===== Test 3: Admin login → menú admin (no cliente) =====
  it('Debe abrir el modal de login e iniciar sesión como administrador', async function () {
    const driver = await createDriver();
    try {
      const loginPage = new LoginPage(driver);
      await loginPage.loginAs('cesafrapu@gmail.com', '12345');

      // Admin ve #menu-admin, no #menu-cliente
      const menuAdmin = await driver.wait(until.elementLocated(By.id('menu-admin')), 5000);
      expect(await menuAdmin.isDisplayed()).to.be.true;
    } finally {
      await driver.quit();
    }
  });

  // ===== Test 4: Admin logout =====
  it('Debe cerrar sesión correctamente', async function () {
    const driver = await createDriver();
    try {
      const loginPage = new LoginPage(driver);
      await loginPage.loginAs('cesafrapu@gmail.com', '12345');
      await driver.sleep(500);

      // Logout en admin es el último botón de #menu-admin (fa-sign-out-alt)
      const logoutBtn = await driver.wait(
        until.elementLocated(By.css('#menu-admin button:last-child')),
        5000
      );
      await logoutBtn.click();
      await driver.sleep(1500);

      // Recargar página para asegurar estado limpio
      await driver.get(BASE_URL);
      await driver.sleep(500);

      // Verificar que volvió al menú de invitado
      const menuGuest = await driver.wait(until.elementLocated(By.id('menu-guest')), 5000);
      expect(await menuGuest.isDisplayed()).to.be.true;
    } finally {
      await driver.quit();
    }
  });

  // ===== Test 5: Invalid credentials =====
  it('Debe rechazar credenciales incorrectas', async function () {
    const driver = await createDriver();
    try {
      const loginPage = new LoginPage(driver);
      await loginPage.loginAs('fake@correo.com', 'wrongpass');

      await driver.sleep(500);
      let foundWrong = false;
      for (let i = 0; i < 5; i++) {
        try {
          const alert = await driver.switchTo().alert();
          const text = await alert.getText();
          await alert.accept();
          if (text === 'Credenciales incorrectas') {
            foundWrong = true;
            break;
          }
        } catch {
          break;
        }
        await driver.sleep(200);
      }
      expect(foundWrong, 'Alert "Credenciales incorrectas" debe aparecer').to.be.true;
    } finally {
      await driver.quit();
    }
  });
});