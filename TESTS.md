# Plan de Testing - Refaccionaria Gallegos

## 1. Sumario

Plan de pruebas de extremo a extremo (E2E) para validar los módulos de autenticación, gestión de productos y flujo de pedidos de la Refaccionaria Gallegos. El plan cubre 15 casos de prueba automatizados que ejercitan la interfaz de usuario mediante Selenium WebDriver, asegurando que el sistema cumple con los requisitos funcionales definidos para el proyecto.

---

## 2. Objetivo

Establecer la estrategia, el alcance, los recursos y los criterios de aceptación para las pruebas automatizadas del sistema web Refaccionaria Gallegos. El objetivo es garantizar que los módulos críticos de la aplicación funcionan correctamente antes de su puesta en producción.

---

## 3. Referencias

| Documento                          | Descripción                                              |
|------------------------------------|----------------------------------------------------------|
| `server.js`                        | Código fuente del backend (API REST en Express)          |
| `public/index.html`                | Interfaz de usuario (SPA en HTML/JS vanilla)            |
| `seed.js`                          | Script de carga de datos de prueba en MongoDB            |
| `tests/setup.js`                   | Configuración compartida de Selenium WebDriver            |
| `tests/pages/LoginPage.js`         | Page Object: modal de inicio de sesión                   |
| `tests/pages/RegisterPage.js`      | Page Object: modal de registro                           |
| `tests/pages/HomePage.js`          | Page Object: página principal y catálogo público         |
| `tests/pages/AdminDashboard.js`    | Page Object: panel de administración                     |
| `tests/auth.test.js`               | Casos de prueba del módulo de autenticación              |
| `tests/products.test.js`           | Casos de prueba del módulo de productos                  |
| `tests/orders.test.js`             | Casos de prueba del módulo de pedidos                    |
| `package.json`                     | Dependencias y scripts del proyecto                      |
| `.github/workflows/tests.yml`       | Pipeline de CI/CD con GitHub Actions                     |

---

## 4. Definiciones y Abreviaturas

| Término      | Significado                                                |
|--------------|-------------------------------------------------------------|
| E2E          | End-to-End / Pruebas de extremo a extremo                  |
| SPA          | Single Page Application / Aplicación de página única        |
| CRUD         | Create, Read, Update, Delete                                |
| POM          | Page Object Model / Modelo de Objetos de Página             |
| Selenium     | Selenium WebDriver  -  herramienta de automatización          |
| Chrome       | Navegador Google Chrome (modo headless)                     |
| MongoDB      | Base de datos NoSQL utilizada por el sistema                |
| CI/CD        | Continuous Integration / Continuous Deployment              |

---

## 5. Alcance de las Pruebas

### 5.1 Elementos de prueba

| Archivo              | Descripción                                           |
|----------------------|-------------------------------------------------------|
| `tests/auth.test.js`     | Pruebas de registro, inicio de sesión y cierre       |
| `tests/products.test.js` | Pruebas de CRUD de productos y catálogo               |
| `tests/orders.test.js`   | Pruebas de panel de pedidos, estadísticas y flujo cliente |

### 5.2 Estructura del proyecto de pruebas

```
tests/
├── setup.js              # WebDriver factory y helpers
│   ├── createDriver()    # Inicializa Chrome headless
│   ├── waitAndFind()     # Espera elemento con retry (2 intentos)
│   ├── typeText()        # Escribe en input con clear previo
│   ├── saveScreenshot()  # Captura pantalla en failure
│   └── dismissAlert()    # Limpia alertas sin falla
│
├── pages/                # Page Objects (POM)
│   ├── LoginPage.js      # open(), loginAs(email, password)
│   ├── RegisterPage.js   # open(), registerAs(nombre, email, pass)
│   ├── HomePage.js       # open(), searchFor(term)
│   └── AdminDashboard.js # isVisible(), openNewProductModal(),
│                         # createProduct(), openFirstEditModal(),
│                         # isMenuAdminVisible()
│
├── auth.test.js          # 5 pruebas de autenticación
├── products.test.js      # 7 pruebas de productos
└── orders.test.js        # 6 pruebas de pedidos (3 admin + 3 cliente)
└── pages/
```

> **Nota:** Cada Page Object implementa navegación con estado limpio (`localStorage.clear()` + `about:blank`) para evitar interferencia entre pruebas.

### 5.3 Funcionalidades a probar

| Módulo         | Funcionalidad                                      |
|----------------|----------------------------------------------------|
| Autenticación  | Mostrar botones de login/registro en UI            |
| Autenticación  | Registro de nuevo usuario                          |
| Autenticación  | Inicio de sesión con credenciales válidas           |
| Autenticación  | Cierre de sesión                                   |
| Autenticación  | Rechazo de credenciales incorrectas                 |
| Productos      | Visualización de inventario en dashboard           |
| Productos      | Indicadores de estadísticas                        |
| Productos      | Apertura de modal de creación                       |
| Productos      | Creación de producto nuevo                         |
| Productos      | Apertura de editor de producto                      |
| Productos      | Catálogo público de productos                      |
| Productos      | Búsqueda y filtro de productos                     |
| Pedidos        | Visualización de tabla de pedidos                  |
| Pedidos        | Menú de administrador                               |
| Pedidos        | Indicadores de análisis (ventas totales)           |
| Pedidos        | Cliente agrega producto al carrito (O-04)          |
| Pedidos        | Cliente completa compra y ve ticket (O-05)         |
| Pedidos        | Cliente ve historial de pedidos (O-06)             |

### 5.4 Funcionalidades NO probadas

| Funcionalidad                            | Motivo                                                          |
|-----------------------------------------|-----------------------------------------------------------------|
| Pasarelas de pago reales (Stripe/PayPal)| El sistema usa simulación de tarjeta con datos fijos (sandbox). Solo se valida el flujo lógico del pedido. |
| Envío de correos electrónicos reales     | No implementado en el backend actual                            |
| Pruebas de estrés o carga masiva         | Fuera del alcance. No se valida el comportamiento con más de 50 usuarios concurrentes. |
| Pruebas de seguridad (OWASP Top 10)      | Requiere un plan de pruebas independiente especializado         |
| Compatibilidad en navegadores móviles   | No se realizan pruebas en viewports móviles ni táctiles         |
| Compatibilidad en Safari o Firefox       | Solo validado en Google Chrome (versión 148+)                   |
| Pruebas de API directa                   | Las APIs se validan indirectamente a través de la UI            |
| Pruebas de accesibilidad (WCAG)           | No contemplado en el alcance actual del proyecto               |

---

## 6. Estrategia de Prueba

### 6.1 Tipo de prueba

- **Pruebas E2E (End-to-End):** Validan flujos completos a través de la UI.
- **Pruebas Funcionales:** Verifican que cada funcionalidad cumple con los requisitos.

### 6.2 Enfoque

- **Caja Negra:** Las pruebas se diseñan desde la perspectiva del usuario final, sin conocimiento de la implementación interna.
- **Automatización:** Todos los casos se ejecutan de forma automatizada con Selenium WebDriver.
- **Page Object Model (POM):** Cada página tiene su propia clase que encapsula selectores y lógica de interacción, separando la lógica de prueba de la implementación UI.

### 6.3 Herramientas

| Herramienta        | Versión      | Propósito                                           |
|-------------------|--------------|-----------------------------------------------------|
| Mocha             | ~11.x        | Test runner / framework de pruebas                 |
| Chai              | ~5.x         | Librería de aserciones (expect syntax)              |
| Selenium WebDriver| 4.44.0       | Automatización de navegador web                     |
| Chrome Headless   | 148+         | Navegador Chromium en modo sin interfaz             |
| GitHub Actions    |  -             | CI/CD pipeline para ejecución automática            |

### 6.4 Diseño de Casos de Prueba

#### Módulo: Autenticación (`auth.test.js`)

| ID   | Caso de Prueba                              | Pasos                                                                 | Resultado Esperado                                    |
|------|----------------------------------------------|------------------------------------------------------------------------|-------------------------------------------------------|
| A-01 | Página principal muestra botones de acceso   | 1. Navegar a `http://localhost:3000`                                  | Los botones "Iniciar Sesión" y "Crear Cuenta" son visibles |
| A-02 | Registro de nuevo usuario                    | 1. Click "Crear Cuenta" 2. Llenar formulario 3. Click "REGISTRARME" | Alerta "Registrado" y modal se cierra                 |
| A-03 | Inicio de sesión con credenciales válidas    | 1. Click "Iniciar Sesión" 2. Ingresar email/pass 3. Click "INGRESAR" | Menú de administrador visible (`#menu-admin`)          |
| A-04 | Cierre de sesión                             | 1. Click botón logout (`#menu-admin button:last-child`) 2. Recargar página | Menú de invitado visible (`#menu-guest`)              |
| A-05 | Rechazo de credenciales incorrectas          | 1. Click "Iniciar Sesión" 2. Ingresar credenciales falsas 3. Click "INGRESAR" | Alerta "Credenciales incorrectas"                     |

#### Módulo: Productos (`products.test.js`)

| ID   | Caso de Prueba                              | Pasos                                                                 | Resultado Esperado                                    |
|------|----------------------------------------------|------------------------------------------------------------------------|-------------------------------------------------------|
| P-01 | Dashboard admin muestra inventario          | 1. Login como admin 2. Ver dashboard                                   | Tabla de productos (`#productos-table`) con al menos 1 fila |
| P-02 | Estadísticas del dashboard                  | 1. Estar en dashboard                                                  | Indicadores `#stat-ventas`, `#stat-pedidos`, `#stat-alertas` visibles |
| P-03 | Apertura de modal de creación               | 1. Click "Nuevo Producto" 2. Cerrar modal                              | Modal `#modal-crear-producto` se abre y cierra         |
| P-04 | Creación de producto nuevo                  | 1. Click "Nuevo Producto" 2. Llenar datos 3. Click "GUARDAR"          | Alerta "OK", producto aparece en tabla                |
| P-05 | Apertura de editor de producto              | 1. Click botón editar en primer producto                              | Modal `#modal-editar-producto` se abre                |
| P-06 | Catálogo público                             | 1. Click logo para ir a home                                           | Tarjetas de productos visibles en `#catalogo .card`   |
| P-07 | Búsqueda de productos                        | 1. Escribir "Freno" en `#buscador`                                    | Solo productos con "Freno" en el nombre               |

#### Módulo: Pedidos (`orders.test.js`)

| ID   | Caso de Prueba                              | Pasos                                                                 | Resultado Esperado                                    |
|------|----------------------------------------------|------------------------------------------------------------------------|-------------------------------------------------------|
| O-01 | Tabla de pedidos en dashboard                | 1. Login como admin 2. Ver dashboard                                   | Tabla `#admin-table` visible                          |
| O-02 | Menú de administrador                        | 1. Login como admin                                                   | Etiqueta "ADMINISTRADOR" visible                      |
| O-03 | Indicadores de análisis                     | 1. Estar en dashboard                                                  | Ventas totales en formato `$X,XXX.XX`               |
| O-04 | Cliente agrega producto al carrito          | 1. Registrar cliente 2. Login 3. Click "AGREGAR" en producto           | Contador del carrito se actualiza                  |
| O-05 | Cliente completa compra                     | 1. Login cliente 2. Agregar productos 3. Abrir carrito 4. Pagar        | Ticket visible con total correcto                   |
| O-06 | Cliente ve historial de pedidos             | 1. Login cliente con pedidos previos 2. Click "Pedidos"                | Lista de pedidos históricos visible                 |

---

## 7. Criterios de Aceptación y Rechazo

### 7.1 Criterio de Aceptación

| Condición                                | Detalle                                                          |
|------------------------------------------|------------------------------------------------------------------|
| Ejecución exitosa                        | El 100% de los 15 casos de prueba deben ejecutarse con estado "passing" |
| Tiempo de ejecución                      | El conjunto completo debe completarse en menos de 60 segundos    |
| Sin errores críticos                     | Ninguna prueba debe fallar por errores de infraestructura (conexión a BD, servidor caído) |

### 7.2 Criterio de Rechazo

| Condición                                      | Acción                                                                                      |
|------------------------------------------------|---------------------------------------------------------------------------------------------|
| Falla cualquier prueba de autenticación (A-01 a A-05) | El sistema **no es apto para producción**. El módulo de acceso es crítico para la seguridad. |
| Falla la creación de producto (P-04)           | El sistema **no es apto para producción**. El CRUD de productos es la funcionalidad principal del negocio. |
| Falla más del 10% de las pruebas               | Se debe detener el despliegue y revisar el código antes de una nueva ejecución.             |

### 7.3 Criterios de Suspensión

Las pruebas se suspenderán de forma automática o manual bajo las siguientes condiciones:

| Condición                                        | Acción                                                                                          |
|---------------------------------------------------|-------------------------------------------------------------------------------------------------|
| El servidor MongoDB no responde tras 3 intentos   | Suspender ejecución, verificar estado del contenedor Docker                                     |
| El puerto 3000 está ocupado por otro proceso       | Suspender ejecución, liberar el puerto con `lsof -ti:3000 \| xargs kill -9`                     |
| El servidor Express no arranca en menos de 10 segundos | Suspender ejecución, revisar errores en `/tmp/server.log`                                |
| La página principal devuelve HTTP 500 o no responde | Suspender ejecución, validar que `npm start` completó sin errores                          |
| Chromedriver no puede iniciar sesión de Chrome    | Suspender ejecución, verificar que Google Chrome 148+ esté instalado                          |

---

## 8. Recursos del Sistema

### 8.1 Requisitos de software

| Componente       | Especificación                                          |
|------------------|---------------------------------------------------------|
| Node.js          | v18.0.0 o superior                                      |
| MongoDB          | Servidor corriendo en `localhost:27017`                 |
| Google Chrome    | Versión 148+                                            |
| npm              | 9+                                                      |
| Sistema Operativo| macOS / Linux / Windows (compatible con Chrome)          |

### 8.2 Requisitos de red

| Puerto | Servicio   | Propósito                    |
|--------|-----------|------------------------------|
| 3000   | Express   | Servidor de la aplicación    |
| 27017  | MongoDB   | Base de datos                |

### 8.3 Base de datos

- **Nombre:** `refaccionaria_gallegos`
- **Población inicial:** 48 productos mediante `npm run seed`
- **Usuario admin preconfigurado:** `cesafrapu@gmail.com` / `12345`

---

## 9. Responsabilidades

| Rol                              | Nombre          | Responsabilidades                                                                                   |
|----------------------------------|-----------------|-----------------------------------------------------------------------------------------------------|
| Líder de Pruebas / QA Automation | Jesús Marentes  | Definir estrategia, criterios de aceptación, supervisar ejecución y firmar liberación                 |
| Desarrollador de Scripts de Automatización | Jesús Marentes | Implementar, depurar y mantener los 15 casos de prueba automatizados en Mocha + Selenium + POM |
| Administrador de Base de Datos (DBA) | Jesús Marentes | Asegurar que MongoDB esté operativo, ejecutar `npm run seed` antes de cada ciclo, verificar integridad de datos |
| Administrador del Sistema          | Jesús Marentes  | Gestionar infraestructura (servidor Express, puertos, Chrome, Docker), pipeline CI/CD              |

---

## 10. Riesgos y Contingencias

| ID  | Riesgo                                              | Probabilidad | Impacto | Acción de Mitigación / Contingencia                                          |
|-----|----------------------------------------------------|--------------|---------|------------------------------------------------------------------------------|
| R-01| Base de datos MongoDB no está iniciada               | Alta         | Alto    | Validar con `docker ps` o `pgrep mongod` antes de `npm test`. Incluir script de verificación pre-ejecución. |
| R-02| Versión de Chrome incompatible con chromedriver       | Media        | Medio   | Mitigado: Selenium 4.44.0 usa `selenium-manager` que descarga el driver automáticamente. |
| R-03| Puerto 3000 ocupado por otro proceso                 | Baja         | Alto    | Script de arranque debe verificar y liberar el puerto con `lsof -ti:3000 \| xargs kill`. |
| R-04| Datos de prueba no sembrados                         | Media        | Medio   | Ejecutar `npm run seed` antes de las pruebas. Incluir en script `pretest`. |
| R-05| Timeout por lentitud del sistema                     | Baja         | Bajo    | Configurar `timeout` en Mocha a 60s. Ajustable por variable de entorno. |
| R-06| Interferencia de estado entre pruebas                | **Alta**     | **Alto**| **Mitigado:** cada Page Object limpia `localStorage` + navegación `about:blank` antes de cargar. Además, `orders.test.js` comparte una sesión de navegador entre sus 3 pruebas mediante `before()` / `after()` para evitar costos de reinicialización. |
| R-07| Datos de prueba duplicados en MongoDB que causen fallos en registro | Media | Medio | Ejecutar `npm run seed` antes de cada ciclo. El seed hace `deleteMany({})` para limpiar la colección. |
| R-08| Imagen de producto base64 demasiado grande (>16 MB)  | Baja         | Medio   | El servidor acepta hasta 50 MB vía `express.json({ limit: '50mb' })`. Las pruebas no usan imágenes reales. |
| R-09| El contenedor Docker de MongoDB se detiene durante la ejecución | Baja | Alto | El workflow de GitHub Actions usa MongoDB como servicio integrado con verificación de salud (`health-cmd`). |

---

## 11. Gestión de Estado entre Pruebas (R-06)

El riesgo R-06 fue identificado durante la fase de调试 y requirió una solución específica que se documenta a continuación.

### 11.1 Problema

Las pruebas fallaban de forma intermitente porque el navegador conservaba la sesión de pruebas anteriores. La navbar se quedaba en estado "authenticated" y los botones de login/registro nunca aparecían, causando `NoSuchElementError` en los selectores `//button[contains(text(), 'Iniciar Sesión')]`.

### 11.2 Solución implementada

Cada Page Object implementa un patrón de navegación con estado limpio:

```javascript
async open() {
  await this.driver.get('about:blank');     // 1. Limpia el DOM
  await this.driver.sleep(200);
  await this.driver.get(BASE_URL);
  await this.driver.executeScript('localStorage.clear();'); // 2. Limpia almacenamiento
  await this.driver.get(BASE_URL);           // 3. Recarga en estado limpio
  await this.waitAndFind(By.css('.logo'));
  await this.waitAndFind(By.id('menu-guest'));
  await this.driver.sleep(300);
}
```

### 11.3 Excepciones

- `orders.test.js` comparte una sesión de navegador entre sus 3 pruebas (uso de `before()` / `after()`) porque las 3 pruebas dependen del mismo estado de autenticación admin, lo cual reduce el tiempo de ejecución al evitar 2 reinicializaciones innecesarias.
- El test de logout recarga la página explícitamente después de cerrar sesión para confirmar el estado limpio del menú invitado.

### 11.4 Verificación

Después de aplicar esta solución, el conjunto completo de pruebas pasó de **11/15** a **15/15** de forma consistente.

---

## 12. Laboratorio de Usabilidad / Citas de Validación

### 12.1 Cita 1  -  Validación de requerimientos con el cliente

| Campo           | Detalle                                                               |
|-----------------|-----------------------------------------------------------------------|
| Fecha           | 13/05/2026                                                            |
| Participantes   | Jesús Marentes (QA), Equipo UAA (Cesar, Jorge, Diego, Daniel)         |
| Duración        | 1 hora                                                                |
| Acuerdos        | Se definieron los 3 módulos críticos: autenticación, productos y pedidos. Se priorizaron 15 casos E2E sobre pruebas unitarias. Se identificó que la gestión de estado del navegador era un riesgo potencial (R-06). |

### 12.2 Cita 2  -  Resolución de flakiness en pruebas E2E

| Campo           | Detalle                                                               |
|-----------------|-----------------------------------------------------------------------|
| Fecha           | 18/05/2026                                                            |
| Participantes   | Jesús Marentes (QA), Equipo de desarrollo                             |
| Duración        | 45 minutos                                                            |
| Problema        | 4 pruebas de autenticación fallaban intermitentemente (`NoSuchElementError`) |
| Solución        | Se implementó navegación con estado limpio (`localStorage.clear()` + `about:blank`) en cada Page Object |
| Resultado       | 15/15 pruebas passing. Se documentó la solución en la sección 11 de este plan. |

### 12.3 Cita 3  -  Revisión de resultados de pruebas E2E

| Campo           | Detalle                                                               |
|-----------------|-----------------------------------------------------------------------|
| Fecha           | 18/05/2026                                                            |
| Participantes   | Jesús Marentes (QA), Equipo de desarrollo                              |
| Duración        | 30 minutos                                                            |
| Acuerdos        | Se revisaron los resultados: 15/15 pruebas passing. Se documentaron los criterios de suspensión, la matriz de riesgos actualizada (R-06 mitigado) y se creó el workflow de CI/CD. Se aprobó el plan para la siguiente fase. |

### 12.4 Cita 4  -  Validación de criterios de aceptación

| Campo           | Detalle                                                               |
|-----------------|-----------------------------------------------------------------------|
| Fecha           | 18/05/2026                                                            |
| Participantes   | Jesús Marentes (QA), Stakeholders del proyecto                        |
| Duración        | 30 minutos                                                            |
| Acuerdos        | Se confirmó que el 100% de las pruebas passing es requisito obligatorio para liberación. Se documentaron las funcionalidades no probadas para evitar malentendidos. |

---

## 13. Ejecución

### 13.1 Prerrequisitos

1. MongoDB corriendo en `localhost:27017`
2. Base de datos `refaccionaria_gallegos` creada
3. Servidor Node.js ejecutándose en `http://localhost:3000`
4. Chrome instalado

### 13.2 Comandos de ejecución

```bash
# 1. Iniciar MongoDB (Docker)
docker start <container_id>

# 2. Sembrar la base de datos
npm run seed

# 3. Iniciar el servidor
npm start

# 4. En otra terminal, ejecutar las pruebas
npm test                 # Todas las pruebas (15 casos)
npm run test:auth        # Solo autenticación (5 casos)
npm run test:products    # Solo productos (7 casos)
npm run test:orders      # Solo pedidos (3 casos)
```

### 13.3 Resultados

```
  Autenticación - Registro e Inicio de Sesión
    [OK] Debe mostrar la página principal con botones de login y registro
    [OK] Debe abrir el modal de registro y crear una nueva cuenta
    [OK] Debe abrir el modal de login e iniciar sesión como administrador
    [OK] Debe cerrar sesión correctamente
    [OK] Debe rechazar credenciales incorrectas

  Pedidos - Dashboard Admin
    [OK] Debe mostrar el dashboard de administrador con pedidos
    [OK] Debe mostrar el menú de administrador al iniciar sesión como admin
    [OK] Debe mostrar las estadísticas de análisis en el dashboard

  Pedidos - Flujo Cliente
    [OK] O-04: Debe agregar producto al carrito como cliente
    [OK] O-05: Debe completar la compra y ver ticket
    [OK] O-06: Debe mostrar historial de pedidos del cliente

  Productos - CRUD y Visualización
    [OK] Debe mostrar el panel de administración con inventario
    [OK] Debe mostrar las estadísticas del dashboard
    [OK] Debe abrir el modal para crear un nuevo producto
    [OK] Debe crear un producto nuevo correctamente
    [OK] Debe abrir el editor de producto existente
    [OK] Debe mostrar productos en el catálogo público
    [OK] Debe filtrar productos por búsqueda

   18 passing (~2m)
```

---

## 14. Ejecución en CI/CD

### 14.1 GitHub Actions

Workflow configurado en `.github/workflows/tests.yml`.

#### Pasos del Pipeline

1. Checkout del código
2. Setup Node.js 20
3. Instalación de dependencias (`npm ci`)
4. Instalación de Chrome (Google Chrome Stable)
5. Inicio de MongoDB como servicio (imagen `mongo:7` con health check)
6. Inicio de la aplicación (`node server.js &`)
7. Seed de la base de datos (`node seed.js`)
8. Espera a que el servidor esté listo (health check con `curl`)
9. Ejecución de pruebas (`npm test`)
10. Upload de artefactos (resultados JSON, screenshots en falla)

#### Configuración del Runner

- OS: Ubuntu Latest
- Node: 20
- Chrome: Latest stable
- MongoDB: 7.0 (servicio integrado con health check)

### 14.2 Variables de entorno CI/CD

| Variable        | Default                                                       | Descripción                              |
|-----------------|---------------------------------------------------------------|------------------------------------------|
| `NODE_ENV`      | `test`                                                        | Entorno de ejecución                     |
| `BASE_URL`      | `http://localhost:3000`                                       | URL base del servidor bajo prueba        |
| `CHROME_BIN`    | `/usr/bin/google-chrome`                                     | Ruta del binario de Chrome               |
| `MONGO_URI`     | `mongodb://127.0.0.1:27017/refaccionaria_gallegos`           | URI de conexión a MongoDB                |

### 14.3 Artefactos generados

- **Test results:** Resultados JSON en `tests/results/` (retención 14 días)
- **Screenshots:** Capturas de pantalla en `tests/screenshots/` solo en falla (retención 14 días)

---

## 15. Entregables de la Prueba

| #  | Entregable                        | Formato    | Ubicación / Detalle                                    |
|----|-----------------------------------|------------|--------------------------------------------------------|
| 1  | Plan de Pruebas                   | Markdown   | `TESTS.md`  -  Este documento completo                   |
| 2  | Scripts de prueba automatizados    | JavaScript | `tests/auth.test.js`, `tests/products.test.js`, `tests/orders.test.js` |
| 3  | Page Objects                      | JavaScript | `tests/pages/LoginPage.js`, `RegisterPage.js`, `HomePage.js`, `AdminDashboard.js`, `ClientPage.js` |
| 4  | Configuración de WebDriver        | JavaScript | `tests/setup.js`  -  Helpers y factory de Selenium      |
| 5  | Configuración de Mocha            | JavaScript | `.mocharc.js`  -  Timeout 60s, reporter spec, exit true  |
| 6  | Pipeline CI/CD                    | YAML       | `.github/workflows/tests.yml`  -  GitHub Actions         |
| 7  | Reporte de ejecución (consola)     | Texto      | Salida estándar de `npm test`. Ejemplo: `18 passing (2m)` |
| 8  | Datos de prueba (seed)            | JavaScript | `seed.js`  -  48 productos para población de MongoDB     |

---

## 16. Métricas de Calidad

| Métrica                              | Objetivo         | Post-Mantenimiento |
|--------------------------------------|------------------|--------------------|
| Pruebas passing                       | 18/18 (100%)     | [OK] 18/18            |
| Tiempo de ejecución                  | < 120 segundos   | [OK] ~2m             |
| Tasa de éxito                        | > 95%            | [OK] 100%             |
| Flakiness                            | < 5%             | [OK] 0%              |
| Cobertura de módulos críticos        | 100%             | [OK] 4/4 módulos      |

---

## 17. Mantenimiento

### 17.1 Agregar Nueva Prueba

1. Crear o actualizar método en el Page Object correspondiente
2. Agregar test case en el archivo `.test.js` apropiado
3. Usar `before()` solo para setup que se comparte entre pruebas del mismo archivo
4. Siempre incluir `after()` para cleanup (cerrar driver con `driver.quit()`)
5. Cada prueba que no comparta `before()` debe usar `createDriver()` individual para garantizar estado limpio

### 17.2 Actualizar Selectores

Los selectores están centralizados en los Page Objects. Actualizar en un solo lugar para afectar todas las pruebas.

### 17.3 Debugging

- Ejecutar prueba individual: `npm run test:auth`
- Ver navegador en acción: comentar `options.addArguments('--headless=new')` en `tests/setup.js`
- Screenshots automática en failure
- Output detallado con spec reporter

---

## 18. Troubleshoot

| Problema                                          | Causa probable                     | Solución                                                          |
|---------------------------------------------------|------------------------------------|-------------------------------------------------------------------|
| `NoSuchElementError: //button[contains(text(), 'Iniciar Sesión')]` | Estado residual del navegador (navbar en modo authenticated) | Usar Page Objects con `localStorage.clear()` + `about:blank` (sección 11) |
| `Element not found after 2 attempts`              | El elemento no está en la página   | Verificar navegación correcta, aumentar timeout en `waitAndFind`  |
| `Failed to create WebDriver`                      | Chrome no instalado                | Verificar instalación de Google Chrome en el sistema              |
| `Connection refused` a MongoDB                     | MongoDB no corriendo               | Iniciar MongoDB antes de ejecutar pruebas                         |
| `Credenciales incorrectas` fallando               | Cuenta admin no existe             | Ejecutar `npm run seed` para crear datos iniciales                |

---

## 19. Notas Técnicas

### 19.1 Selenium Manager

Selenium WebDriver 4.44.0 incluye **selenium-manager** integrado que detecta automáticamente la versión de Chrome instalada y descarga el chromedriver correspondiente. **No es necesario instalar chromedriver manualmente.**

### 19.2 Headless Mode

Las pruebas se ejecutan en modo `--headless=new` de Chrome para entornos CI o sin interfaz gráfica. Para depuración visual, modificar `tests/setup.js`:

```javascript
// Comentar la siguiente línea para ver el navegador en acción
options.addArguments('--headless=new');
```

### 19.3 Dependencias

```json
{
  "chai": "^6.2.2",
  "mocha": "^11.7.5",
  "selenium-webdriver": "^4.44.0"
}
```

### 19.4 Limitaciones

- Solo Chrome headless (por ahora)
- No hay ejecución en paralelo
- Base de datos compartida entre pruebas
- `orders.test.js` usa `before()` compartido en ambos describe blocks para optimizar tiempo de ejecución

### 19.5 Decisiones de Diseño Clave

| Decisión                    | Razón                                                                                      |
|-----------------------------|--------------------------------------------------------------------------------------------|
| POM con estado limpio      | Mitigar R-06: evitar interferencia de estado entre pruebas                                  |
| `before()` en orders.test.js| Las 3 pruebas de pedidos dependen del mismo estado admin; compartir sesión reduce ~2 min   |
| Retry en `waitAndFind`      | Elementos pueden no estar immediately disponibles tras navegación o animación de modal     |
| `dismissAlert()` en afterEach | Limpiar alertas residuales que pueden bloquear la siguiente prueba                    |
| Screenshots automáticas en failure | Facilitar debugging en CI sin intervención manual                               |
| Email único con timestamp   | Evitar colisiones en registros sucesivos (el seed limpia la DB, pero los tests pueden ejecutarse sin seed) |

---

## 20. Referencias

- [Mocha Documentation](https://mochajs.org/)
- [Chai Documentation](https://www.chaijs.com/api/)
- [Selenium WebDriver](https://www.selenium.dev/documentation/webdriver/)
- [Page Object Model](https://www.selenium.dev/documentation/en/guidelines_and_approvals/page_object_models/)
- [GitHub Actions Documentation](https://docs.github.com/actions)

---

*Fin del documento  -  PLAN-REFA-GALLEGOS-001 (versión 3.0  -  Post-Mantenimiento)*