---
title: "Proceso de Mantenimiento de Software - Refaccionaria Gallegos"
subtitle: "Documento completo 10 puntos"
author: "Equipo de Mantenimiento"
date: "02/06/2026"
---

\newpage

# 1. Pruebas realizadas al SW para determinar caracteristicas actuales

## 1.1 Plan de Pruebas (TESTS.md)

### 1.1.1 Objetivo

Verificar el correcto funcionamiento del sistema web Refaccionaria Gallegos mediante
pruebas automatizadas E2E (Extremo a Extremo), cubriendo los modulos de autenticacion,
productos y pedidos en los roles de administrador y cliente.

### 1.1.2 Alcance

| Caracteristica | Incluye | Excluye |
|----------------|---------|---------|
| Autenticacion | Registro, login, logout, rechazo de credenciales | Recuperacion de contrasena, 2FA |
| Productos CRUD | Visualizar, crear, editar catalogo publico y busqueda | Exportacion, importacion masiva |
| Pedidos Admin | Dashboard, tabla de pedidos, menu admin, estadisticas | Cancelacion de pedidos, reembolsos |
| Flujo Cliente | Carrito, pago (simulado), historial de pedidos | Facturacion, envio real, cupones |

### 1.1.3 No funcionales cubiertos

| Atributo | Cobertura |
|----------|-----------|
| Seguridad | JWT, bcrypt, middleware de proteccion de rutas admin |
| Usabilidad | Navegacion con estado limpio (POM con localStorage.clear) |
| Compatibilidad | Solo Google Chrome (headless) |
| Confiabilidad | 3 reintentos automaticos en waitAndFind, manejo de alertas |

### 1.1.4 Estructura del proyecto de pruebas

```
tests/
|-- setup.js              # WebDriver factory, helpers
|-- pages/
|   |-- LoginPage.js      # Pagina de inicio de sesion
|   |-- RegisterPage.js   # Pagina de registro
|   |-- HomePage.js       # Pagina principal / catalogo
|   |-- AdminDashboard.js # Dashboard de administrador
|   |-- ClientPage.js     # Flujo de cliente
|-- auth.test.js          # 5 pruebas de autenticacion
|-- products.test.js      # 7 pruebas de productos
|-- orders.test.js        # 6 pruebas de pedidos
```

### 1.1.5 Diseno de Casos de Prueba

#### Autenticacion

| ID | Caso de Prueba | Pasos | Criterio de Aceptacion |
|----|----------------|-------|------------------------|
| A-01 | Pagina principal con botones de login y registro | 1. Navegar a / | Botones visibles en navbar |
| A-02 | Crear nueva cuenta | 1. Click registro 2. Llenar formulario 3. Submit | Modal de login aparece |
| A-03 | Iniciar sesion como admin | 1. Click login 2. Credenciales admin 3. Submit | Dashboard admin visible |
| A-04 | Cerrar sesion | 1. Login admin 2. Click cerrar sesion | Boton login visible de nuevo |
| A-05 | Rechazar credenciales incorrectas | 1. Login con pass incorrecto | Modal error visible |

#### Productos

| ID | Caso de Prueba | Pasos | Criterio de Aceptacion |
|----|----------------|-------|------------------------|
| P-01 | Panel admin con inventario | 1. Login admin | Tabla de productos visible |
| P-02 | Estadisticas del dashboard | 1. Login admin | Tarjetas de stats visibles |
| P-03 | Modal crear producto | 1. Login admin 2. Click "Nuevo Producto" | Modal con formulario |
| P-04 | Crear producto | 1. Login admin 2. Llenar modal 3. Guardar | Producto aparece en tabla |
| P-05 | Editar producto | 1. Login admin 2. Click editar en producto | Modal editor se abre |
| P-06 | Catalogo publico | 1. Navegar a / | Tarjetas de producto visibles |
| P-07 | Busqueda de productos | 1. Escribir en buscador 2. Esperar resultados | Resultados filtrados |

#### Pedidos Admin

| ID | Caso de Prueba | Pasos | Criterio de Aceptacion |
|----|----------------|-------|------------------------|
| O-01 | Tabla de pedidos | 1. Login admin | Tabla de pedidos visible |
| O-02 | Menu de administrador | 1. Login admin 2. Verificar elementos | Indicadores y secciones visibles |
| O-03 | Ventas totales en dashboard | 1. Login admin 2. Ver panel | Ventas en formato $X,XXX.XX |

#### Flujo Cliente

| ID | Caso de Prueba | Pasos | Criterio de Aceptacion |
|----|----------------|-------|------------------------|
| O-04 | Agregar producto al carrito | 1. Registrar cliente 2. Login 3. Click "AGREGAR" | Contador carrito se actualiza |
| O-05 | Completar compra | 1. Login cliente 2. Agregar productos 3. Abrir carrito 4. Pagar | Ticket visible con total correcto |
| O-06 | Historial de pedidos | 1. Login cliente con pedidos previos 2. Click "Pedidos" | Lista de pedidos historicos visible |

### 1.1.6 Resultados

```
  Autenticacion - Registro e Inicio de Sesion
    [OK] Debe mostrar la pagina principal con botones de login y registro
    [OK] Debe abrir el modal de registro y crear una nueva cuenta
    [OK] Debe abrir el modal de login e iniciar sesion como administrador
    [OK] Debe cerrar sesion correctamente
    [OK] Debe rechazar credenciales incorrectas

  Pedidos - Dashboard Admin
    [OK] Debe mostrar el dashboard de administrador con pedidos
    [OK] Debe mostrar el menu de administrador al iniciar sesion como admin
    [OK] Debe mostrar las estadisticas de analisis en el dashboard

  Pedidos - Flujo Cliente
    [OK] O-04: Debe agregar producto al carrito como cliente
    [OK] O-05: Debe completar la compra y ver ticket
    [OK] O-06: Debe mostrar historial de pedidos del cliente

  Productos - CRUD y Visualizacion
    [OK] Debe mostrar el panel de administracion con inventario
    [OK] Debe mostrar las estadisticas del dashboard
    [OK] Debe abrir el modal para crear un nuevo producto
    [OK] Debe crear un producto nuevo correctamente
    [OK] Debe abrir el editor de producto existente
    [OK] Debe mostrar productos en el catalogo publico
    [OK] Debe filtrar productos por busqueda

   18 passing (~2m)
```

\newpage

# 2. Analisis y determinacion de necesidades de mantenimiento

## 2.1 Resumen de Hallazgos (como-arreglarlo.md)

Tras el analisis del codigo fuente y la ejecucion de las pruebas E2E iniciales, se
identificaron 12 hallazgos (H-01 a H-12) con la siguiente distribucion por severidad:

| Severidad | Cantidad | IDs |
|-----------|----------|-----|
| Critico | 3 | H-01, H-02, H-03 |
| Alto | 3 | H-04, H-05, H-06 |
| Medio | 4 | H-07, H-08, H-09, H-10 |
| Bajo | 2 | H-11, H-12 |

### 2.1.1 Descripcion de Hallazgos

| ID | Hallazgo | Modulo | Severidad |
|----|----------|--------|-----------|
| H-01 | Contrasenas almacenadas en texto plano | Autenticacion | Critico |
| H-02 | Admin maestro hardcodeado en el codigo fuente | Autenticacion | Critico |
| H-03 | Rutas de admin sin proteccion (no hay middleware) | Backend | Critico |
| H-04 | Descuento de stock usa nombre en vez de _id | Pedidos | Alto |
| H-05 | Descuento de stock fijo en 1 por item (ignora cantidad) | Pedidos | Alto |
| H-06 | No hay autenticacion real (sin JWT / sin sesiones) | Autenticacion | Alto |
| H-07 | seed.js no crea el usuario admin en BD | Base de datos | Medio |
| H-08 | Imagenes locales no servidas | Frontend | Medio |
| H-09 | Sin validacion de campos obligatorios en creacion de producto | Frontend | Medio |
| H-10 | Sin validacion de datos en registro (email, password) | Backend | Medio |
| H-11 | Falta try/catch en varias operaciones del frontend | Frontend | Bajo |
| H-12 | Las pruebas no cubren el flujo de compra completo (cliente) | Tests | Bajo |

### 2.1.2 Soluciones propuestas

**H-01: Contrasenas en texto plano** - Usar bcrypt para hashear contrasenas en registro
y bcrypt.compare() en login.

**H-02: Admin maestro hardcodeado** - Mover credenciales a variables de entorno y
almacenar en BD con contrasena hasheada.

**H-03: Rutas admin sin proteccion** - Implementar middleware requireAdmin que verifique
token JWT y rol de administrador.

**H-04: Stock usa nombre en vez de _id** - Cambiar busqueda de producto por _id en
lugar de nombre.

**H-05: Descuento fijo en 1** - Usar la cantidad solicitada en lugar de valor fijo 1.

**H-06: Sin autenticacion real** - Implementar JWT con almacenamiento en localStorage
y envio en headers de peticiones admin.

**H-07: seed.js no crea admin** - Agregar creacion de usuario admin con bcrypt en seed.js.

**H-08: Imagenes locales no servidas** - Usar placeholders por categoria cuando no
exista la imagen.

**H-09: Sin validacion campos en producto** - Agregar validacion de campos obligatorios
en formulario de producto.

**H-10: Sin validacion en registro** - Validar formato de email y longitud minima de
contrasena en backend.

**H-11: Falta try/catch en frontend** - Envolver todas las llamadas fetch en try/catch
con manejo de errores.

**H-12: Pruebas no cubren flujo compra** - Agregar 3 pruebas E2E de flujo cliente
(O-04, O-05, O-06) con Page Object ClientPage.js.

\newpage

# 3. Registro de peticiones de mantenimiento del SW

## 3.1 Peticiones registradas (docs/peticiones/)

Se registraron 12 peticiones de mantenimiento (PET-001 a PET-012), una por cada
hallazgo identificado. Todas las peticiones fueron completadas.

### PET-001: Contrasenas en texto plano

- **Hallazgo:** H-01
- **Severidad:** Critico
- **Responsable:** ELIAS CARDONA
- **Archivos:** server.js, package.json (+bcrypt)
- **Solucion:** Implementar bcrypt para hash de contrasenas en registro y login

### PET-002: Admin maestro hardcodeado

- **Hallazgo:** H-02
- **Severidad:** Critico
- **Responsable:** ELIAS CARDONA
- **Archivos:** server.js, seed.js
- **Solucion:** Mover admin a BD con contrasena hasheada

### PET-003: Rutas admin sin proteccion

- **Hallazgo:** H-03
- **Severidad:** Critico
- **Responsable:** GUILLERMO NAVARRETE
- **Archivos:** server.js (+jsonwebtoken)
- **Solucion:** Middleware requireAdmin con JWT

### PET-004: Stock usa nombre en vez de _id

- **Hallazgo:** H-04
- **Severidad:** Alto
- **Responsable:** FABIAN HERRERA
- **Archivos:** server.js, public/index.html
- **Solucion:** Usar _id del producto para descuento de stock

### PET-005: Descuento fijo en 1 (ignora cantidad)

- **Hallazgo:** H-05
- **Severidad:** Alto
- **Responsable:** FABIAN HERRERA
- **Archivos:** server.js, public/index.html
- **Solucion:** Descontar cantidad real del stock

### PET-006: Sin autenticacion real (JWT)

- **Hallazgo:** H-06
- **Severidad:** Alto
- **Responsable:** ELIAS CARDONA
- **Archivos:** server.js, public/index.html
- **Solucion:** Implementar JWT con tokens

### PET-007: seed.js no crea usuario admin

- **Hallazgo:** H-07
- **Severidad:** Medio
- **Responsable:** JENNIFER ESPARZA
- **Archivos:** seed.js
- **Solucion:** Agregar admin con bcrypt en seed.js

### PET-008: Imagenes locales no servidas

- **Hallazgo:** H-08
- **Severidad:** Medio
- **Responsable:** JENNIFER ESPARZA
- **Archivos:** public/index.html
- **Solucion:** Placeholders por categoria

### PET-009: Sin validacion campos en producto

- **Hallazgo:** H-09
- **Severidad:** Medio
- **Responsable:** FABIAN HERRERA
- **Archivos:** public/index.html
- **Solucion:** Validar campos obligatorios en formulario

### PET-010: Sin validacion en registro

- **Hallazgo:** H-10
- **Severidad:** Medio
- **Responsable:** GUILLERMO NAVARRETE
- **Archivos:** server.js
- **Solucion:** Validar email y password en backend

### PET-011: Falta try/catch en frontend

- **Hallazgo:** H-11
- **Severidad:** Bajo
- **Responsable:** FABIAN HERRERA
- **Archivos:** public/index.html
- **Solucion:** Envolver fetch en try/catch

### PET-012: Pruebas no cubren flujo compra

- **Hallazgo:** H-12
- **Severidad:** Bajo
- **Responsable:** JESUS MARENTES
- **Archivos:** tests/orders.test.js, tests/pages/ClientPage.js
- **Solucion:** Agregar O-04, O-05, O-06

\newpage

# 4. Planeacion general y detallada

## 4.1 Organizacion del equipo

| Nombre | Rol |
|--------|-----|
| ELIAS EDUARDO CARDONA RODRIGUEZ | Backend / Seguridad |
| JENNIFER ESPARZA CASTANEDA | Base de Datos / Infraestructura |
| GUILLERMO NAVARRETE VALDIVIA | Backend / Validacion |
| JESUS EMILIO MARENTES VEJAR | QA / Pruebas / Metricas |
| FABIAN HERRERA RODRIGUEZ | Frontend / Full-stack |

## 4.2 Asignacion de Hallazgos por Responsable

| ID | Hallazgo | Severidad | Responsable |
|----|----------|-----------|-------------|
| H-01 | Contrasenas en texto plano | Critico | ELIAS CARDONA |
| H-02 | Admin maestro hardcodeado | Critico | ELIAS CARDONA |
| H-03 | Rutas admin sin proteccion | Critico | GUILLERMO NAVARRETE |
| H-04 | Stock usa nombre en vez de _id | Alto | FABIAN HERRERA |
| H-05 | Descuento fijo en 1 (ignora cantidad) | Alto | FABIAN HERRERA |
| H-06 | Sin autenticacion real (JWT) | Alto | ELIAS CARDONA |
| H-07 | seed.js no crea usuario admin | Medio | JENNIFER ESPARZA |
| H-08 | Imagenes locales no servidas | Medio | JENNIFER ESPARZA |
| H-09 | Sin validacion campos en producto | Medio | FABIAN HERRERA |
| H-10 | Sin validacion en registro | Medio | GUILLERMO NAVARRETE |
| H-11 | Falta try/catch en frontend | Bajo | FABIAN HERRERA |
| H-12 | Pruebas no cubren flujo compra | Bajo | JESUS MARENTES |

## 4.3 Fases de ejecucion

### Fase 1 - Seguridad (Dias 1-3)

| Tarea | Responsable | Duracion | Entregable |
|-------|-------------|----------|------------|
| PET-001: Implementar bcrypt en login y registro | ELIAS CARDONA | 1 dia | server.js actualizado |
| PET-002: Mover admin a BD | ELIAS CARDONA | 1 dia | server.js + seed.js |
| PET-003: Middleware de autenticacion en rutas admin | GUILLERMO NAVARRETE | 1 dia | server.js con requireAdmin |
| PET-006: Implementar JWT en login | ELIAS CARDONA | 2 dias | server.js + index.html con tokens |
| Pruebas post-fase: npm test (15/15) | JESUS MARENTES | 1 hr | Reporte de resultados |

### Fase 2 - Funcionalidad (Dias 4-5)

| Tarea | Responsable | Duracion | Entregable |
|-------|-------------|----------|------------|
| PET-004: Usar _id en lugar de nombre para stock | FABIAN HERRERA | 1 dia | server.js + index.html |
| PET-005: Descontar cantidad real del stock | FABIAN HERRERA | 1 dia | server.js + index.html |
| PET-007: seed.js crea admin en BD | JENNIFER ESPARZA | 1 dia | seed.js actualizado |
| Pruebas post-fase: npm test (15/15) | JESUS MARENTES | 1 hr | Reporte |

### Fase 3 - UX y Robustez (Dias 6-7)

| Tarea | Responsable | Duracion | Entregable |
|-------|-------------|----------|------------|
| PET-008: Servir imagenes locales o placeholders | JENNIFER ESPARZA | 1 dia | index.html |
| PET-009: Validar campos en creacion de producto | FABIAN HERRERA | 1 dia | index.html con validaciones |
| PET-010: Validar email y password en registro | GUILLERMO NAVARRETE | 1 dia | server.js con validaciones |
| PET-011: try/catch en todos los fetch | FABIAN HERRERA | 1 dia | index.html |
| Pruebas post-fase: npm test (15/15) | JESUS MARENTES | 1 hr | Reporte |

### Fase 4 - Calidad (Dia 8)

| Tarea | Responsable | Duracion | Entregable |
|-------|-------------|----------|------------|
| PET-012: Agregar pruebas de flujo cliente (O-04 a O-06) | JESUS MARENTES | 2 dias | tests/orders.test.js + ClientPage.js |
| Pruebas post-fase: npm test (18/18) | JESUS MARENTES | 1 hr | Reporte |

## 4.4 Cronograma General

| Dia | Fase | Puntos cubiertos |
|-----|------|-------------------|
| Dia 1 | 1. Pruebas iniciales + Registro de peticiones | 1, 2, 3 |
| Dia 2-3 | 2. Ejecucion Fase 1 (Seguridad) | 5 |
| Dia 4 | 3. Verificacion Fase 1 + Ejecucion Fase 2 | 5, 6 |
| Dia 5 | 4. Verificacion Fase 2 + Ejecucion Fase 3 | 5, 6 |
| Dia 6 | 5. Verificacion Fase 3 + Ejecucion Fase 4 | 5, 6 |
| Dia 7 | 6. Pruebas finales + Metricas | 6, 8 |
| Dia 8 | 7. Documentacion + Acta + Revision final | 7, 9, 10 |

\newpage

# 5. Ejecucion del mantenimiento

## 5.1 Correcciones aplicadas

### server.js - Backend

Se implementaron las siguientes mejoras en el backend:

1.  **bcrypt** para hash de contrasenas - Registro (POST /api/registro) usa
    bcrypt.hash(), Login (POST /api/login) usa bcrypt.compare(). (PET-001)
2.  **Eliminacion de admin hardcodeado** - Se removio la logica de credenciales
    fijas del codigo. El admin se autentica contra la BD. (PET-002)
3.  **Middleware requireAdmin** - Funcion que verifica token JWT y rol admin
    para proteger rutas /api/admin/*. (PET-003)
4.  **JWT** - Login genera token JWT firmado, el frontend lo almacena en
    localStorage y lo envia en headers. (PET-006)
5.  **Correccion de descuento de stock** - Busca producto por _id y descuenta
    la cantidad real, no 1. (PET-004, PET-005)
6.  **Validacion de registro** - Verifica formato de email y longitud de
    password (min. 6 caracteres). (PET-010)

### seed.js - Base de Datos

Se agrego creacion de usuario administrador con contrasena hasheada via
bcrypt. (PET-007)

### public/index.html - Frontend

1.  **JWT storage** - Almacena token en localStorage, lo envia en headers
    de peticiones admin. (PET-006)
2.  **Placeholders por categoria** - Cuando una imagen no existe, se asigna
    un placeholder segun la categoria del producto. (PET-008)
3.  **Validacion de producto** - Campos obligatorios validados antes de
    enviar el formulario (nombre, precio, stock minimos). (PET-009)
4.  **try/catch** - Todas las llamadas fetch envueltas en try/catch con
    manejo de errores y alertas. (PET-011)
5.  **Carrito corregido** - Usa _id del producto y cantidad real para
    el descuento de stock. (PET-004, PET-005)

### tests/ - Pruebas

1.  **ClientPage.js** - Nuevo Page Object para flujo de compra de cliente:
    navegacion, carrito, pago, historial. (PET-012)
2.  **orders.test.js** - 3 nuevas pruebas E2E (O-04, O-05, O-06) para flujo
    cliente. (PET-012)
3.  **setup.js** - BASE_URL cambiado a http://127.0.0.1:3000.

## 5.2 Archivos modificados

| Archivo | Lineas (antes) | Lineas (despues) | Diferencia |
|---------|----------------|------------------|------------|
| server.js | 222 | 249 | +27 |
| public/index.html | ~500 | 608 | +108 |
| seed.js | 79 | 109 | +30 |
| tests/orders.test.js | - | 162 | Nuevas pruebas |
| tests/pages/ClientPage.js | - | 115 | Nuevo page object |
| tests/setup.js | - | 89 | Actualizado |

\newpage

# 6. Pruebas de codigo y resultados

## 6.1 Verificaciones post-correccion

Para cada PET se creo un reporte de verificacion (VER-001 a VER-012) en
docs/verificaciones/. Todas las verificaciones resultaron APROBADAS.

### VER-001: Verificacion bcrypt

- Correccion implementada: Si
- npm test pasa: Si
- Prueba especifica: A-03 (login admin), A-05 (credenciales incorrectas)
- Veredicto: Aprobado

### VER-002: Verificacion admin en BD

- Correccion implementada: Si
- npm test pasa: Si
- Prueba especifica: A-03 (login admin funciona contra BD)
- Veredicto: Aprobado

### VER-003: Verificacion middleware requireAdmin

- Correccion implementada: Si
- npm test pasa: Si
- Prueba especifica: P-01 (admin puede ver inventario)
- Veredicto: Aprobado

### VER-004: Verificacion stock usa _id

- Correccion implementada: Si
- npm test pasa: Si
- Prueba especifica: O-05 (compra descuenta stock)
- Veredicto: Aprobado

### VER-005: Verificacion descuento cantidad real

- Correccion implementada: Si
- npm test pasa: Si
- Prueba especifica: O-05 (compra con cantidad multiple)
- Veredicto: Aprobado

### VER-006: Verificacion JWT

- Correccion implementada: Si
- npm test pasa: Si
- Prueba especifica: A-03 a A-05 (todo el flujo auth con JWT)
- Veredicto: Aprobado

### VER-007: Verificacion seed crea admin

- Correccion implementada: Si
- npm test pasa: Si
- Prueba especifica: npm run seed + A-03 (login admin)
- Veredicto: Aprobado

### VER-008: Verificacion placeholders imagenes

- Correccion implementada: Si
- npm test pasa: Si
- Prueba especifica: P-06 (catalogo publico muestra imagenes)
- Veredicto: Aprobado

### VER-009: Verificacion validacion campos producto

- Correccion implementada: Si
- npm test pasa: Si
- Prueba especifica: P-04 (creacion de producto exitosa)
- Veredicto: Aprobado

### VER-010: Verificacion validacion registro

- Correccion implementada: Si
- npm test pasa: Si
- Prueba especifica: A-02 (registro exitoso)
- Veredicto: Aprobado

### VER-011: Verificacion try/catch frontend

- Correccion implementada: Si
- npm test pasa: Si
- Prueba especifica: Todas las pruebas frontend (sin errores no capturados)
- Veredicto: Aprobado

### VER-012: Verificacion pruebas flujo cliente

- Correccion implementada: Si
- npm test pasa: Si (18/18)
- Prueba especifica: O-04, O-05, O-06
- Veredicto: Aprobado

## 6.2 Resultados finales de pruebas

```
  Autenticacion - Registro e Inicio de Sesion      5/5  [OK]
  Pedidos - Dashboard Admin                        3/3  [OK]
  Pedidos - Flujo Cliente                          3/3  [OK]
  Productos - CRUD y Visualizacion                 7/7  [OK]
  ------------------------------------------------------
  TOTAL                                           18/18 [OK]
```

\newpage

# 7. Actualizacion en documentacion para preparar entrega a cliente

## 7.1 Documentos actualizados

### README.md

Actualizado con:
- Descripcion del proyecto y tecnologias utilizadas
- Instrucciones de instalacion y ejecucion
- Credenciales predefinidas (admin)
- Guia de pruebas (npm test y variantes)
- Estructura del proyecto completa
- Funcionalidades del sistema
- Equipo de desarrollo

### MANUAL-USUARIO.md (nuevo)

Guia basica de uso del sistema que incluye:
- Acceso al sistema (crear cuenta, iniciar sesion, cerrar sesion)
- Roles de usuario (cliente y administrador)
- Catalogo de productos y busqueda
- Carrito de compras y proceso de pago
- Historial de pedidos
- Panel de administracion (estadisticas, inventario, pedidos)
- Consejos utiles

### docs/REQUISITOS.md (nuevo)

Documento de requisitos del sistema con:
- Requisitos de software (Node.js, MongoDB, Chrome)
- Requisitos de red (puertos 3000 y 27017)
- Dependencias de produccion y desarrollo
- Configuracion de base de datos
- Variables de entorno

### TESTS.md (actualizado v3.0)

Plan de pruebas actualizado post-mantenimiento:
- 18 pruebas documentadas (antes 15)
- Nuevos casos de prueba O-04 a O-06 (flujo cliente)
- Resultados actualizados (18/18 passing)
- Metricas de calidad post-mantenimiento
- Page Object ClientPage.js documentado

\newpage

# 8. Parametros o Caracteristicas de metricas (Mantenibilidad)

## 8.1 Caracteristicas de mantenibilidad ISO/IEC 25000 (Metrica 3)

De acuerdo con el estandar ISO/IEC 25000 (SQuaRE), la mantenibilidad del
software se evalua a traves de cinco subcaracteristicas. A continuacion se
describe como cada una fue aplicada y evaluada en el presente mantenimiento.

### 8.1.1 Trazabilidad (Traceability)

Capacidad de rastrear un elemento del software hacia sus requisitos o
hallazgos de origen.

**Aplicacion en el proyecto:**

- Cada hallazgo (H-01 a H-12) esta vinculado a su peticion de mantenimiento
  (PET-001 a PET-012) mediante una relacion 1:1 documentada.
- Cada PET tiene su correspondiente verificacion (VER-001 a VER-012).
- El plan de mantenimiento mapea cada hallazgo al responsable, archivos
  modificados y fase de ejecucion.
- Los casos de prueba E2E (A-01 a A-05, P-01 a P-07, O-01 a O-06) estan
  documentados con trazabilidad a los modulos funcionales.
- Los commits en git siguen el formato `fix: PET-00X descripcion`.

```
Hallazgo (H-0X) -> PET-0X -> Implementacion -> VER-0X -> Prueba E2E
```

**Evaluacion:**

| Aspecto | Pre | Post |
|---------|-----|------|
| Vinculacion hallazgo->peticion | No existia | H-0X -> PET-0X (1:1) |
| Verificacion post-correccion | No existia | PET-0X -> VER-0X |
| Trazabilidad en git | No | Commits con formato estandar |

### 8.1.2 Analizabilidad (Analysability)

Capacidad de diagnosticar deficiencias o causas de fallo en el software.

**Aplicacion en el proyecto:**

- **Analisis de codigo fuente:** Se reviso manualmente cada archivo del
  proyecto identificando 12 hallazgos con severidad asignada.
- **Pruebas E2E como diagnostico:** La suite de 18 pruebas permite detectar
  regresiones inmediatamente. El nombre del test y el Page Object senalan
  el modulo afectado.
- **Manejo de errores:** Todas las operaciones fetch en el frontend estan
  envueltas en try/catch con mensajes descriptivos.
- **Logs del servidor:** Express imprime errores con contexto.
- **Screenshots automaticas:** Las pruebas E2E generan capturas en fallo.

**Evaluacion:**

| Aspecto | Pre | Post |
|---------|-----|------|
| Errores capturados en frontend | No (sin try/catch) | Si (todos los fetch) |
| Mensajes de error descriptivos | No | Si |
| Screenshots en fallo E2E | No | Si |
| Logs de servidor con contexto | Parcial | Completo |

### 8.1.3 Modificabilidad (Modifiability)

Capacidad de implementar cambios en el software de manera eficiente.

**Aplicacion en el proyecto:**

- **Arquitectura modular:** El backend separa rutas, modelos y middleware.
  Los Page Objects encapsulan la interaccion con el navegador.
- **Centralizacion de selectores:** Los selectores CSS/XPath estan definidos
  exclusivamente en los Page Objects.
- **Variables de entorno:** JWT_SECRET y MONGO_URI centralizados.
- **Dependencias externas separadas:** bcrypt, jsonwebtoken como modulos npm.

**Evaluacion:**

| Aspecto | Pre | Post |
|---------|-----|------|
| Centralizacion de configuracion | No | Si (variables entorno) |
| Modularidad (middleware separado) | No | Si (requireAdmin) |
| Page Objects | 4 | 5 (+ClientPage.js) |
| Separacion de responsabilidades | Baja | Media-Alta |

### 8.1.4 Estabilidad (Stability)

Capacidad de evitar efectos inesperados ante modificaciones.

**Aplicacion en el proyecto:**

- **Pruebas de regresion:** Suite completa despues de cada fase.
- **Ejecuciones post-fase documentadas:** 4 rondas de npm test.
- **0% flakiness:** Ninguna prueba no-determinista.
- **Estado limpio:** localStorage.clear() + about:blank entre pruebas.
- **Manejo de alertas:** afterEach descarta alertas residuales.

**Evaluacion:**

| Aspecto | Pre | Post |
|---------|-----|------|
| Pruebas de regresion post-fase | No se ejecutaban | 4 ejecuciones: 15/15, 15/15, 15/15, 18/18 |
| Flakiness | 0% | 0% |
| Estado limpio entre pruebas | No | Si |
| Manejo de alertas residuales | No | Si |

### 8.1.5 Facilidad de prueba (Testability)

Capacidad de probar el software de manera efectiva.

**Aplicacion en el proyecto:**

- **Suite automatizada E2E:** 18 pruebas cubren 4 modulos funcionales.
- **Page Object Model:** 5 Page Objects reutilizables.
- **Comandos npm dedicados:** npm test, test:auth, test:products, test:orders.
- **Headless mode:** Chrome headless para CI, con opcion visual.
- **Reintentos automaticos:** waitAndFind con 3 reintentos.

**Evaluacion:**

| Aspecto | Pre | Post |
|---------|-----|------|
| Total pruebas E2E | 15 | 18 |
| Modulos cubiertos | 3 | 4 |
| Page Objects | 4 | 5 |
| Comandos npm | 2 | 4 |
| Tiempo de ejecucion | ~60s | ~2m |

## 8.2 Diagrama de aplicacion de mantenibilidad ISO

```mermaid
graph TB
    subgraph ISO["MANTENIBILIDAD ISO/IEC 25000"]
        direction TB

        subgraph TRZ["TRAZABILIDAD"]
            T1["H-01 a H-12"]
            T2["PET-001 a PET-012"]
            T3["VER-001 a VER-012"]
            T4["18 pruebas E2E"]
            T1 --> T2 --> T3 --> T4
        end

        subgraph ANL["ANALIZABILIDAD"]
            A1["try/catch en todos los fetch"]
            A2["Logs de servidor descriptivos"]
            A3["Screenshots automaticas en fallo"]
            A4["Analisis de codigo fuente"]
        end

        subgraph MOD["MODIFICABILIDAD"]
            M1["Middleware requireAdmin separado"]
            M2["5 Page Objects (POM)"]
            M3["Variables de entorno"]
            M4["Dependencias npm modulares"]
        end

        subgraph EST["ESTABILIDAD"]
            E1["npm test post-fase 1: 15/15"]
            E2["npm test post-fase 2: 15/15"]
            E3["npm test post-fase 3: 15/15"]
            E4["npm test post-fase 4: 18/18"]
            E5["0% flakiness"]
        end

        subgraph TST["FACILIDAD DE PRUEBA"]
            S1["18 pruebas E2E"]
            S2["5 Page Objects"]
            S3["4 comandos npm"]
            S4["Headless + modo visual"]
            S5["3 reintentos automaticos"]
        end
    end

    TRZ --> ANL
    ANL --> MOD
    MOD --> EST
    EST --> TST
```

## 8.3 Resumen de evolucion por caracteristica ISO

| Caracteristica | Pre-MTO | Post-MTO | Mejora |
|----------------|---------|----------|--------|
| Trazabilidad | Ninguna trazabilidad | 12 hallazgos -> 12 PET -> 12 VER -> 18 pruebas | Alta |
| Analizabilidad | Sin try/catch, sin logs | try/catch total, logs, screenshots en fallo | Alta |
| Modificabilidad | Sin middleware, config hardcodeada | requireAdmin, 5 PO, variables entorno | Media-Alta |
| Estabilidad | Sin regresion post-cambios | 4 ejecuciones post-fase, 0% flakiness | Alta |
| Facilidad de prueba | 15 pruebas, 3 modulos | 18 pruebas, 4 modulos, 4 comandos npm | Media |

## 8.4 Metricas cuantitativas complementarias

### Linea base (pre-mantenimiento)

| # | Metrica | Valor | Detalle |
|---|---------|-------|---------|
| M1 | LOC server.js | 222 | Sin bcrypt, JWT, ni middleware |
| M1 | LOC index.html | ~500 | Sin validaciones, sin try/catch |
| M1 | LOC seed.js | 79 | Sin creacion de admin |
| M1 | Archivos tests/ | 9 | Sin ClientPage.js |
| M2 | Criticos | 3 | H-01, H-02, H-03 |
| M2 | Altos | 3 | H-04, H-05, H-06 |
| M2 | Medios | 4 | H-07, H-08, H-09, H-10 |
| M2 | Bajos | 2 | H-11, H-12 |
| M3 | Cobertura | 3/3 modulos | Auth, productos, pedidos admin |
| M4 | Pruebas passing | 15/15 (100%) | Suite inicial |
| M5 | Tiempo ejecucion | ~60s | Suite inicial |
| M6 | Flakiness | 0% | Sin fallos intermitentes |

### Post-mantenimiento

| # | Metrica | Valor | Detalle |
|---|---------|-------|---------|
| M1 | LOC server.js | 249 | +27 lineas |
| M1 | LOC index.html | 608 | +108 lineas |
| M1 | LOC seed.js | 109 | +30 lineas |
| M1 | Archivos tests/ | 11 | +ClientPage.js |
| M1 | Total LOC | 1,810 | +20.6% |
| M2 | Hallazgos | 0 | 12/12 resueltos |
| M3 | Cobertura | 4/4 modulos | +Flujo cliente |
| M4 | Pruebas passing | 18/18 (100%) | 5 auth + 7 productos + 6 pedidos |
| M5 | Tiempo ejecucion | ~2m | Aumento por 3 pruebas cliente |
| M6 | Flakiness | 0% | Sin fallos intermitentes |

### Evolucion y metas

| Indicador | Pre-MTO | Post-MTO | Meta | Cumple |
|-----------|---------|----------|------|--------|
| Pruebas passing | 15/15 | 18/18 | 100% | Si |
| Hallazgos criticos | 3 | 0 | 0 | Si |
| Hallazgos altos | 3 | 0 | 0 | Si |
| Cobertura modulos | 3/3 | 4/4 | 100% | Si |
| Flakiness | 0% | 0% | <5% | Si |
| Tiempo ejecucion | ~60s | ~2m | <3 min | Si |
| LOC server.js | 222 | 249 | <300 | Si |
| LOC index.html | ~500 | 608 | <700 | Si |

## 8.5 Observaciones

- El incremento de ~310 lineas totales (+20.6%) es aceptable considerando la
  incorporacion de bcrypt, JWT, middleware requireAdmin, validaciones,
  placeholders y nuevas pruebas.
- El tiempo de ejecucion aumento de ~60s a ~2m debido a las 3 nuevas pruebas
  de flujo cliente (O-04, O-05, O-06).
- No se detectaron dependencias desactualizadas que requieran atencion.
- La deuda tecnica se redujo a cero (12 -> 0 hallazgos).
- La flakiness se mantiene en 0% gracias al estado limpio entre pruebas.

\newpage

# 9. Acta de liberacion o entrega de mantenimiento de SW

## ACTA DE LIBERACION - Mantenimiento Refaccionaria Gallegos

**Version del sistema:** v2.0.0
**Fecha de liberacion:** 02/06/2026

### Alcance del mantenimiento

Mantenimiento correctivo y preventivo aplicado al sistema web de Refaccionaria
Gallegos, cubriendo 12 hallazgos (H-01 a H-12) organizados en 4 fases:

| Fase | Area | Hallazgos |
|------|------|-----------|
| Fase 1 - Seguridad | Autenticacion y control de acceso | H-01, H-02, H-03, H-06 |
| Fase 2 - Funcionalidad | Logica de negocio e infraestructura | H-04, H-05, H-07 |
| Fase 3 - UX y Robustez | Frontend y validaciones | H-08, H-09, H-10, H-11 |
| Fase 4 - Calidad | Pruebas E2E | H-12 |

### Hallazgos resueltos

| PET | Hallazgo | Severidad | Estado | Responsable |
|-----|----------|-----------|--------|-------------|
| PET-001 | H-01 - Contrasenas en texto plano | Critico | Resuelto | ELIAS CARDONA |
| PET-002 | H-02 - Admin maestro hardcodeado | Critico | Resuelto | ELIAS CARDONA |
| PET-003 | H-03 - Rutas admin sin proteccion | Critico | Resuelto | GUILLERMO NAVARRETE |
| PET-004 | H-04 - Stock usa nombre en vez de _id | Alto | Resuelto | FABIAN HERRERA |
| PET-005 | H-05 - Descuento fijo en 1 | Alto | Resuelto | FABIAN HERRERA |
| PET-006 | H-06 - Sin autenticacion real (JWT) | Alto | Resuelto | ELIAS CARDONA |
| PET-007 | H-07 - seed.js no crea usuario admin | Medio | Resuelto | JENNIFER ESPARZA |
| PET-008 | H-08 - Imagenes locales no servidas | Medio | Resuelto | JENNIFER ESPARZA |
| PET-009 | H-09 - Sin validacion campos en producto | Medio | Resuelto | FABIAN HERRERA |
| PET-010 | H-10 - Sin validacion en registro | Medio | Resuelto | GUILLERMO NAVARRETE |
| PET-011 | H-11 - Falta try/catch en frontend | Bajo | Resuelto | FABIAN HERRERA |
| PET-012 | H-12 - Pruebas no cubren flujo compra | Bajo | Resuelto | JESUS MARENTES |

### Resultados de pruebas

| Modulo | Pruebas | Resultado |
|--------|---------|-----------|
| Autenticacion (auth.test.js) | 5 | 5/5 |
| Productos (products.test.js) | 7 | 7/7 |
| Pedidos admin (orders.test.js) | 3 | 3/3 |
| Flujo cliente (orders.test.js) | 3 | 3/3 |
| **TOTAL** | **18** | **18/18** |

### Datos de prueba

| Item | Valor |
|------|-------|
| Usuario admin | cesafrapu@gmail.com |
| Contrasena admin | 12345 |
| BD | refaccionaria_gallegos |
| Seed | npm run seed (48 productos + admin) |
| Puerto | 3000 |

### Documentacion entregada

| Documento | Ubicacion |
|-----------|-----------|
| Plan de pruebas | TESTS.md |
| Analisis de hallazgos | como-arreglarlo.md |
| Peticiones de mantenimiento | docs/peticiones/PET-001.md a PET-012.md |
| Verificaciones | docs/verificaciones/VER-001.md a VER-012.md |
| Plan de mantenimiento | PLAN-MANTENIMIENTO.md |
| Metricas | docs/METRICAS.md |
| Manual de usuario | MANUAL-USUARIO.md |
| Requisitos del sistema | docs/REQUISITOS.md |
| Acta de liberacion | docs/ACTA-LIBERACION.md |
| Revision final | docs/REVISION-FINAL.md |

### Firmas

| Nombre | Rol | Firma |
|--------|-----|-------|
| JESUS EMILIO MARENTES VEJAR | QA / Lider de Pruebas | |
| ELIAS EDUARDO CARDONA RODRIGUEZ | Desarrollador Backend | |
| JENNIFER ESPARZA CASTANEDA | Desarrolladora BD | |
| GUILLERMO NAVARRATE VALDIVIA | Desarrollador Backend | |
| FABIAN HERRERA RODRIGUEZ | Desarrollador Full-stack | |

\newpage

# 10. Revision o Evaluacion de SW con correcciones aplicadas

## Resultados por area funcional

| Area | Hallazgos | Estatus | Observaciones |
|------|-----------|---------|---------------|
| Seguridad (H-01, H-02, H-03, H-06) | 4 | Aprobado | bcrypt, JWT, requireAdmin, admin en BD |
| Funcionalidad (H-04, H-05) | 2 | Aprobado | Stock usa _id y cantidad real |
| Base de datos (H-07) | 1 | Aprobado | seed.js crea admin con hash |
| Frontend/UX (H-08, H-09) | 2 | Aprobado | Placeholders, validacion campos |
| Validaciones (H-10) | 1 | Aprobado | Email y password validados |
| Robustez (H-11) | 1 | Aprobado | try/catch en todos los fetch |
| Pruebas (H-12) | 1 | Aprobado | Flujo cliente cubierto (O-04 a O-06) |
| Documentacion | - | Aprobado | README, MANUAL-USUARIO, REQUISITOS, TESTS |
| Metricas | - | Aprobado | METRICAS.md completo |

## Veredicto General

**APROBADO** - El sistema cumple con todos los criterios de aceptacion definidos
en el plan de mantenimiento. Los 12 hallazgos han sido corregidos y verificados,
la suite de pruebas E2E pasa al 100%, y la documentacion esta completa.

## Checklist Final

- [OK] Todos los PET en estado "Completado"
- [OK] npm test pasa al 100% (18/18)
- [OK] No hay contrasenas en texto plano (bcrypt implementado)
- [OK] No hay admin hardcodeado (admin en BD con hash)
- [OK] Las rutas admin requieren autenticacion (JWT + middleware)
- [OK] El stock se descuenta correctamente (usa _id + cantidad real)
- [OK] Los campos de formularios tienen validacion (frontend + backend)
- [OK] La documentacion esta actualizada
- [OK] El acta de liberacion esta firmada
- [OK] Las metricas estan documentadas

## Resumen de ejecucion del plan

| Punto | Actividad | Estado |
|-------|-----------|--------|
| 1 | Pruebas al SW (linea base) | Completo |
| 2 | Analisis de necesidades (hallazgos) | Completo |
| 3 | Registro de peticiones (12 PET) | Completo |
| 4 | Planeacion general y detallada | Completo |
| 5 | Ejecucion del mantenimiento (12 PET) | Completo |
| 6 | Pruebas de verificacion (12 VER) | Completo |
| 7 | Actualizacion de documentacion | Completo |
| 8 | Metricas de mantenibilidad | Completo |
| 9 | Acta de liberacion | Completo |
| 10 | Revision final | Completo |
