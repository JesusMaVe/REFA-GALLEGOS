# Cómo Arreglarlo  -  Refaccionaria Gallegos

Documento complementario al Plan de Pruebas (`TESTS.md`). Describe las correcciones y mejoras identificadas durante el análisis del código fuente y la ejecución de las pruebas E2E.

---

## 1. Resumen de Hallazgos

| ID   | Hallazgo                                                    | Módulo        | Severidad | Estado |
|------|-------------------------------------------------------------|---------------|-----------|--------|
| H-01 | Contraseñas almacenadas en texto plano                      | Autenticación | **Crítico** | Pendiente |
| H-02 | Admin maestro hardcodeado en el código fuente                | Autenticación | **Crítico** | Pendiente |
| H-03 | Rutas de admin sin protección (no hay middleware)            | Backend       | **Crítico** | Pendiente |
| H-04 | Descuento de stock usa `nombre` en vez de `_id`             | Pedidos       | Alto       | Pendiente |
| H-05 | Descuento de stock fijo en 1 por item (ignora cantidad)      | Pedidos       | Alto       | Pendiente |
| H-06 | No hay autenticación real (sin JWT / sin sesiones)           | Autenticación | Alto       | Pendiente |
| H-07 | seed.js no crea el usuario admin en BD                       | Base de datos | Medio      | Pendiente |
| H-08 | Imágenes locales no servidas (ruta `PRODUCTOS/` no existe en static) | Frontend | Medio | Pendiente |
| H-09 | Sin validación de campos obligatorios en creación de producto | Frontend     | Medio      | Pendiente |
| H-10 | Sin validación de datos en registro (email, password)        | Backend       | Medio      | Pendiente |
| H-11 | Falta `try/catch` en varias operaciones del frontend         | Frontend     | Bajo       | Pendiente |
| H-12 | Las pruebas no cubren el flujo de compra completo (cliente)  | Tests        | Bajo       | Pendiente |

---

## 2. Correcciones Pendientes

### H-01: Contraseñas en texto plano

**Archivo:** `server.js:73`

```javascript
// [FAIL] Actual: comparación directa en texto plano
const usuario = await Usuario.findOne({ email, password });
```

**Solución:** Usar `bcrypt` para hashear contraseñas en registro y comparar con `bcrypt.compare()` en login.

**Archivos a modificar:** `server.js`, `package.json` (agregar dependencia `bcrypt`)

```javascript
// [OK] En registro (POST /api/registro)
const bcrypt = require('bcrypt');
const saltRounds = 10;
const hashedPassword = await bcrypt.hash(password, saltRounds);
const nuevoUsuario = new Usuario({ nombre, email, password: hashedPassword, rol: 'cliente' });

// [OK] En login (POST /api/login)
const usuario = await Usuario.findOne({ email });
if (usuario && await bcrypt.compare(password, usuario.password)) {
  // autenticado
}
```

---

### H-02: Admin maestro hardcodeado

**Archivo:** `server.js:67`

```javascript
// [FAIL] Actual: credenciales fijas en código
if (email === 'cesafrapu@gmail.com' && password === '12345') {
    return res.json({ mensaje: 'Bienvenido Admin', rol: 'admin', ... });
}
```

**Solución:** Mover a variables de entorno y almacenar en BD con contraseña hasheada.

```javascript
// [OK] En seed.js  -  crear admin en BD con bcrypt
const adminPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'admin123', 10);
await Usuario.create({
  nombre: 'Administrador',
  email: process.env.ADMIN_EMAIL || 'admin@refaccionaria.com',
  password: adminPassword,
  rol: 'admin'
});
```

**Archivos a modificar:** `server.js`, `seed.js`, `.env` (nuevo)

---

### H-03: Rutas de admin sin protección

**Archivo:** `server.js:174-210`

```javascript
// [FAIL] Actual: cualquiera puede acceder sin verificar rol
app.get('/api/admin/pedidos', async (req, res) => { ... });
```

**Solución:** Agregar middleware de autenticación y verificación de rol admin.

```javascript
// [OK] Middleware de autenticación
function requireAdmin(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ mensaje: 'No autorizado' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.rol !== 'admin') return res.status(403).json({ mensaje: 'Acceso denegado' });
    req.usuario = decoded;
    next();
  } catch {
    res.status(401).json({ mensaje: 'Token inválido' });
  }
}

app.get('/api/admin/pedidos', requireAdmin, async (req, res) => { ... });
```

**Archivos a modificar:** `server.js`, `package.json` (agregar `jsonwebtoken`)

---

### H-04: Descuento de stock usa `nombre` en vez de `_id`

**Archivo:** `server.js:153`

```javascript
// [FAIL] Actual: busca por nombre (colisión si hay productos homónimos)
await Producto.updateOne({ nombre: item.nombre }, { $inc: { stock: -1 } });
```

**Solución:** El carrito debe enviar el `_id` del producto en lugar del nombre.

```javascript
// [OK] En el frontend (index.html)  -  función agregarCarrito
function agregarCarrito(id, nombre, precio) {
  carrito.push({ _id: id, nombre, precio });
  // ...
}

// [OK] En server.js
for (const item of req.body.items) {
  await Producto.updateOne({ _id: item._id }, { $inc: { stock: -1 } });
}
```

**Archivos a modificar:** `public/index.html`, `server.js`

---

### H-05: Descuento de stock fijo en 1 por item

**Archivo:** `server.js:153`

```javascript
// [FAIL] Actual: descuenta 1 sin importar la cantidad
{ $inc: { stock: -1 } }
```

**Solución:** Agregar campo `cantidad` en los items del carrito.

```javascript
// [OK] En server.js
for (const item of req.body.items) {
  const cantidad = item.cantidad || 1;
  await Producto.updateOne({ _id: item._id }, { $inc: { stock: -cantidad } });
}
```

**Archivos a modificar:** `server.js`, `public/index.html`

---

### H-06: Sin autenticación real (JWT/sesiones)

**Archivo:** `public/index.html:313` y `server.js:62-85`

```javascript
// [FAIL] Actual: confía ciegamente en localStorage del cliente
const saved = localStorage.getItem('user_session');
if(saved) { usuario = JSON.parse(saved); actualizarUI(); }
```

**Solución:** Implementar JWT. El backend emite un token al hacer login, el frontend lo envía en cada request, el servidor valida el token en cada ruta protegida.

**Archivos a modificar:** `server.js`, `public/index.html`

---

### H-07: seed.js no crea el usuario admin

**Archivo:** `seed.js`  -  solo inserta productos, nunca usuarios.

**Solución:** Agregar inserción del usuario admin en `seed.js`.

```javascript
// [OK] Agregar al seed
const UsuarioSchema = new mongoose.Schema({
  nombre: String, email: String, password: String, rol: String
});
const Usuario = mongoose.model('Usuario', UsuarioSchema);

await Usuario.deleteMany({ rol: 'admin' });
await Usuario.create({
  nombre: 'Administrador',
  email: 'cesafrapu@gmail.com',
  password: await bcrypt.hash('12345', 10),
  rol: 'admin'
});
```

**Archivos a modificar:** `seed.js`

---

### H-08: Imágenes locales no servidas

**Archivo:** `server.js:15`

```javascript
// [FAIL] Actual: solo sirve `public/`
app.use(express.static('public'));
```

Hay referencias a imágenes como `PRODUCTOS/valvulapvc.jpg` dentro del código, pero no existe la carpeta `public/PRODUCTOS/` ni las imágenes están siendo servidas.

**Solución:** Crear la carpeta `public/PRODUCTOS/` con las imágenes, o cambiar la lógica del frontend para usar placeholders consistentemente.

```javascript
// [OK] Opción A: Crear la carpeta y agregar al static
// mkdir -p public/PRODUCTOS
// (colocar imágenes allí)

// [OK] Opción B (recomendada): Usar siempre placeholders cuando no hay imagen base64
// Ya implementado parcialmente en index.html:340:
let imgSrc = (p.imagen && p.imagen.startsWith('data:'))
  ? p.imagen
  : (DEFAULT_IMAGES[p.categoria] || DEFAULT_IMAGES['General']);
```

**Archivos a modificar:** Crear `public/PRODUCTOS/` con assets, o actualizar `public/index.html` para ignorar rutas locales.

---

### H-09: Sin validación de campos en creación de producto

**Archivo:** `public/index.html:372-378`

```javascript
// [FAIL] Actual: no valida que los campos tengan datos
const body = {
  nombre: document.getElementById('new-nombre').value,
  // Si está vacío, se guarda un producto sin nombre
};
```

**Solución:**

```javascript
// [OK] Validar antes de enviar
const nombre = document.getElementById('new-nombre').value.trim();
const precio = parseFloat(document.getElementById('new-precio').value);
const stock = parseInt(document.getElementById('new-stock').value);

if (!nombre) return alert('El nombre es obligatorio');
if (isNaN(precio) || precio <= 0) return alert('Precio inválido');
if (isNaN(stock) || stock < 0) return alert('Stock inválido');
```

**Archivos a modificar:** `public/index.html`

---

### H-10: Sin validación en registro

**Archivo:** `server.js:88-104`

```javascript
// [FAIL] Actual: no valida formato de email ni longitud de password
const { nombre, email, password } = req.body;
```

**Solución:**

```javascript
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!nombre || nombre.trim().length < 2) return res.status(400).json({ mensaje: 'Nombre muy corto' });
if (!emailRegex.test(email)) return res.status(400).json({ mensaje: 'Email inválido' });
if (!password || password.length < 6) return res.status(400).json({ mensaje: 'Contraseña debe tener al menos 6 caracteres' });
```

**Archivos a modificar:** `server.js`

---

### H-11: Falta try/catch en operaciones frontend

**Archivo:** `public/index.html`  -  múltiples funciones sin manejo de errores:

```javascript
// [FAIL] Ejemplo en procesarYGuardarProducto (línea 376)
await fetch(`${API}/productos`, { method:'POST', ... });
```

**Solución:** Agregar `try/catch` en todas las funciones que hacen fetch.

```javascript
async function procesarYGuardarProducto() {
  try {
    // ... validación ...
    const res = await fetch(`${API}/productos`, { ... });
    if (!res.ok) throw new Error(await res.text());
    alert("OK");
    cerrarModales();
    cargarDatosAdmin();
  } catch (e) {
    alert("Error al guardar: " + e.message);
  }
}
```

**Archivos a modificar:** `public/index.html`

---

### H-12: Pruebas no cubren flujo de compra completo

**Archivo:** `tests/orders.test.js`  -  solo prueba el dashboard admin.

**Solución:** Agregar pruebas para el flujo cliente:

| ID   | Caso de Prueba                              | Pasos                                                                    | Resultado Esperado                              |
|------|----------------------------------------------|--------------------------------------------------------------------------|-------------------------------------------------|
| O-04 | Cliente agrega producto al carrito            | 1. Login como cliente 2. Click "AGREGAR" en un producto                  | Contador del carrito se actualiza               |
| O-05 | Cliente completa compra                       | 1. Login con test user 2. Agregar 2 productos 3. Abrir carrito 4. Pagar  | Ticket visible con total correcto               |
| O-06 | Cliente ve historial de pedidos               | 1. Login cliente con pedidos previos 2. Click "Pedidos"                  | Lista de pedidos históricos visible             |

**Archivos a modificar:** `tests/orders.test.js`, posiblemente `tests/pages/ClientPage.js` (nuevo page object)

---

## 3. Prioridad de Implementación

| Prioridad | ID(s)     | Justificación                                                                  |
|-----------|-----------|--------------------------------------------------------------------------------|
| **P0**    | H-01, H-02, H-03 | Vulnerabilidades de seguridad críticas. Imprescindible antes de producción.   |
| **P1**    | H-04, H-05, H-06 | Errores funcionales que afectan la integridad del inventario y autenticación. |
| **P2**    | H-07, H-08, H-09, H-10 | Mejoras de robustez y experiencia de usuario.                                |
| **P3**    | H-11, H-12 | Mejoras de mantenibilidad y cobertura de pruebas.                             |

---

## 4. Roadmap Sugerido

```
Fase 1 (Seguridad)
├── H-01: bcrypt para contraseñas
├── H-02: Admin en BD + variables de entorno
├── H-03: Middleware de autenticación en rutas admin
├── H-06: JWT en login
└── Ejecutar tests -> 15/15 passing

Fase 2 (Funcionalidad)
├── H-04: Usar _id en lugar de nombre para stock
├── H-05: Descontar cantidad real (no fijo 1)
├── H-07: seed.js crea admin en BD
└── Ejecutar tests -> 15/15 passing

Fase 3 (UX y Robustez)
├── H-08: Servir imágenes locales o placeholders
├── H-09: Validar campos en crear/editar producto
├── H-10: Validar email y password en registro
└── Ejecutar tests -> 15/15 passing

Fase 4 (Calidad)
├── H-11: try/catch en todos los fetch del frontend
├── H-12: Agregar pruebas de flujo cliente
└── Ejecutar tests -> 18/18 passing (con nuevas pruebas)
```

---

## 5. Verificación Post-Corrección

Después de cada fase, ejecutar el suite completo:

```bash
npm run seed    # Repoblar BD
npm test        # 15 pruebas deben pasar
```

Las pruebas existentes (`TESTS.md` sección 6.4) validan los módulos de autenticación, productos y pedidos. Ninguna corrección debe romper pruebas existentes.

---

## 6. Configuración de Entorno Recomendada

Agregar archivo `.env` (no versionado):

```bash
# .env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/refaccionaria_gallegos
JWT_SECRET=refaccionaria-gallegos-secret-key-2026
ADMIN_EMAIL=cesafrapu@gmail.com
ADMIN_PASSWORD=12345
BCRYPT_SALT_ROUNDS=10
```

Y cargarlo con `npm install dotenv`:

```javascript
// server.js  -  inicio
require('dotenv').config();
```

---

*Documento generado a partir del análisis del código fuente (server.js, seed.js, public/index.html) y los resultados de las pruebas E2E automatizadas.*
