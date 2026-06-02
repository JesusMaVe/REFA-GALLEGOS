# REFA-GALLEGOS

Sistema web para **Refaccionaria Gallegos**  -  optimiza y automatiza los procesos internos de la refaccionaria: inventario, pedidos, clientes y panel administrativo.

## Tecnologías

| Capa | Tecnología |
|------|------------|
| Backend | Node.js + Express |
| Base de Datos | MongoDB (Mongoose) |
| Frontend | HTML5, CSS, JavaScript vanilla |
| Autenticación | JWT + bcrypt |
| Pruebas E2E | Mocha + Chai + Selenium WebDriver |

## Dependencias

**Producción:** `express`, `mongoose`, `cors`, `bcrypt`, `jsonwebtoken`
**Desarrollo:** `mocha`, `chai`, `selenium-webdriver`

## Instalación y Ejecución

```bash
# 1. Clonar
git clone <repo-url>
cd REFA-GALLEGOS

# 2. Instalar dependencias
npm install

# 3. Iniciar MongoDB (Docker)
docker start <container_id>

# 4. Sembrar base de datos (productos + admin)
npm run seed

# 5. Iniciar servidor
npm start

# 6. Abrir navegador en http://localhost:3000
```

### Credenciales predefinidas

| Rol | Email | Contraseña |
|-----|-------|------------|
| Admin | cesafrapu@gmail.com | 12345 |

## Pruebas

```bash
npm test              # Suite completo (18 pruebas E2E)
npm run test:auth     # Solo autenticación
npm run test:products # Solo productos
npm run test:orders   # Solo pedidos
```

## Estructura del Proyecto

```
REFA-GALLEGOS/
├── public/              # Frontend (HTML, CSS, JS)
│   └── index.html       # SPA  -  interfaz de usuario
├── server.js            # Backend  -  API REST + Middleware
├── seed.js              # Población inicial de BD
├── tests/               # Pruebas E2E (Mocha + Selenium)
│   ├── pages/           # Page Objects (POM)
│   ├── auth.test.js     # 5 pruebas de autenticación
│   ├── products.test.js # 7 pruebas de productos
│   └── orders.test.js   # 6 pruebas de pedidos
├── docs/                # Documentación del proyecto
│   ├── peticiones/      # Registro de peticiones de mantenimiento
│   └── verificaciones/  # Verificaciones post-corrección
├── PLAN-MANTENIMIENTO.md# Plan detallado de mantenimiento
├── TESTS.md             # Plan de pruebas
└── como-arreglarlo.md   # Análisis de hallazgos y soluciones
```

## Funcionalidades

- **Autenticación:** Registro, inicio de sesión con JWT, cierre de sesión
- **Catálogo público:** Búsqueda y filtrado de productos
- **Carrito de compras:** Agregar productos, cantidades, pago simulado
- **Panel Admin:** CRUD de productos, gestión de pedidos, estadísticas, alertas de stock
- **Seguridad:** Contraseñas hasheadas con bcrypt, rutas protegidas con JWT, validación de datos

## Equipo

| Nombre | Rol |
|--------|-----|
| ELIAS EDUARDO CARDONA RODRÍGUEZ | Backend / Seguridad |
| JENNIFER ESPARZA CASTAÑEDA | Base de Datos / Infraestructura |
| GUILLERMO NAVARRETE VALDIVIA | Backend / Validación |
| JESÚS EMILIO MARENTES VEJAR | QA / Pruebas / Métricas |
| FABIÁN HERRERA RODRÍGUEZ | Frontend / Full-stack |

---
