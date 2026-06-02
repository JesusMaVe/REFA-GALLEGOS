/**
 * Test data fixtures for E2E tests
 * Provides unique test users and product data per run
 */

function generateUniqueEmail() {
  return `test_${Date.now()}@correo.com`;
}

const testUsers = {
  newUser: {
    nombre: 'Test Usuario',
    get email() {
      return generateUniqueEmail();
    },
    password: 'testpass123',
  },
  admin: {
    email: 'cesafrapu@gmail.com',
    password: '12345',
  },
};

const testProducts = {
  newProduct: {
    nombre: 'Producto Test Selenium',
    marca: 'TestBrand',
    precio: '999',
    stock: '10',
  },
  searchTerm: 'Freno',
};

module.exports = {
  testUsers,
  testProducts,
  generateUniqueEmail,
};