# BRIEFING — JESÚS MARENTES

## Rol
Calidad — Pruebas automatizadas E2E (Selenium + Mocha)

## Hallazgos asignados
- **H-12** — Pruebas E2E no cubren flujo de compra del cliente (PET-012) — Bajo

---

## Contexto del proyecto
Sistema web de Refaccionaria Gallegos (Node.js + Express + MongoDB). El equipo de mantenimiento agregó una suite de pruebas E2E con Selenium WebDriver y Mocha, pero solo cubría autenticación y productos. No existían pruebas del flujo completo del cliente (carrito, pago, historial).

---

## H-12: Pruebas no cubren flujo compra

### Problema
Existían pruebas para autenticación (5 casos) y productos (7 casos) y pedidos admin (3 casos), pero **no había pruebas para el flujo del cliente**:
- O-04: Agregar producto al carrito
- O-05: Completar la compra y ver ticket
- O-06: Consultar historial de pedidos

### Solución
Se diseñaron e implementaron 3 nuevos casos de prueba E2E:

#### 1. Estructura de pruebas
```
tests/
├── setup.js                 # WebDriver factory, helpers
├── pages/
│   ├── LoginPage.js         # Page Object del login
│   ├── RegisterPage.js      # Page Object del registro
│   ├── HomePage.js          # Page Object de la página principal
│   ├── AdminDashboard.js    # Page Object del dashboard admin
│   └── ClientPage.js        # Page Object del flujo cliente (NUEVO)
├── auth.test.js             # 5 pruebas de autenticación
├── products.test.js         # 7 pruebas de productos
└── orders.test.js           # 6 pruebas (3 admin + 3 cliente)
```

#### 2. Page Object ClientPage.js
Métodos implementados:
```js
class ClientPage {
    // Registrar un nuevo usuario y loguearse automáticamente
    async registerAndLogin(driver, nombre, email, password) { ... }

    // Hacer clic en "AGREGAR" en el primer producto disponible
    async addProductToCart(driver) { ... }

    // Abrir carrito, hacer clic en "PAGAR" y aceptar alerta
    async completePurchase(driver) { ... }

    // Navegar a la sección de pedidos del cliente
    async viewOrderHistory(driver) { ... }
}
```

#### 3. Casos de prueba en orders.test.js

**O-04 — Agregar producto al carrito:**
```js
it('O-04: Debe agregar producto al carrito como cliente', async function() {
    const driver = await createDriver();
    try {
        await clientPage.registerAndLogin(driver, nombre, email, pass);
        await clientPage.addProductToCart(driver);
        const counter = await driver.findElement(By.id('cart-counter')).getText();
        expect(counter).to.equal('1');
        await saveScreenshot(driver, 'O-04-carrito');
    } finally {
        await driver.quit();
    }
});
```

**O-05 — Completar la compra y ver ticket:**
```js
it('O-05: Debe completar la compra y ver ticket', async function() {
    // 1. Registrar y loguear
    // 2. Agregar producto al carrito
    // 3. Abrir carrito y hacer clic en "PAGAR"
    // 4. Aceptar alerta de confirmación
    // 5. Verificar que el ticket aparece con el total correcto
});
```

**O-06 — Historial de pedidos:**
```js
it('O-06: Debe mostrar historial de pedidos del cliente', async function() {
    // 1. Login como cliente que ya tiene pedidos
    // 2. Navegar a "Pedidos"
    // 3. Verificar que se muestra la lista de pedidos históricos
});
```

#### 4. Configuración de setup.js
- Factory de WebDriver con Chrome headless
- Función `waitAndFind()` con 3 reintentos automáticos
- Manejo de alertas con `dismissAlert()`
- Captura de pantallas con `saveScreenshot()`
- Timeout global de 30 segundos
- Limpieza de estado con `localStorage.clear()` entre pruebas

### Archivos creados/modificados
- `tests/pages/ClientPage.js` (nuevo)
- `tests/orders.test.js` (modificado — se agregaron O-04, O-05, O-06)

### Evidencias para la presentación
- **Terminal:** 18/18 pruebas passing
- **Código:** ClientPage.js con los métodos del flujo cliente
- **Screenshots:** `tests/screenshots/O-04-carrito.png` y `tests/screenshots/O-05-ticket.png`

### Cómo ejecutar las pruebas
```bash
# Todas las pruebas
npm test

# Solo las de pedidos (incluye flujo cliente)
npm run test:orders

# Con reporte detallado
npx mocha tests/**/*.test.js --timeout 30000
```

### Posibles preguntas
1. ¿Qué es un Page Object?
   *R: Es un patrón de diseño que encapsula los selectores y métodos de cada página en una clase. Si el HTML cambia, solo se modifica el Page Object, no las pruebas.*
2. ¿Por qué Selenium y no Cypress o Playwright?
   *R: Selenium es la herramienta más estándar y compatible. El proyecto ya tenía ChromeDriver instalado.*
3. ¿Por qué hay screenshots automáticos?
   *R: Para tener evidencia visual de que la prueba realmente ejecutó la acción. La maestra pidió evidencia del antes y después.*
4. ¿Cuánto tardan las pruebas?
   *R: Aproximadamente 2 minutos las 18 pruebas. O-05 es la más lenta porque simula el flujo completo de compra.*
5. ¿Qué cubren exactamente O-04, O-05 y O-06?
   *R: El flujo completo del cliente: registro, login, agregar al carrito, pagar (con alerta simulada), ver ticket generado y consultar historial de pedidos.*

---

## Resumen técnico rápido

| Concepto | Detalle |
|----------|---------|
| Framework de pruebas | Mocha + Chai + Selenium WebDriver |
| Navegador | Google Chrome (headless) |
| Page Objects | 5 clases: Login, Register, Home, AdminDashboard, ClientPage |
| Total de pruebas | 18 (5 auth + 7 products + 6 orders) |
| Nuevas pruebas | 3 (O-04, O-05, O-06) |
| Resultado | 18/18 passing (100%) |
| Screenshots automáticos | O-04 (carrito), O-05 (ticket) |
