# Desarrollo del Tema

## 1. Pruebas realizadas al SW para determinar caracteristicas actuales

### 1.1 Plan de pruebas

Se diseno un plan de pruebas automatizadas E2E utilizando Mocha como test runner,
Chai para aserciones y Selenium WebDriver con Chrome headless para la automatizacion
del navegador. La suite inicial contemplo 15 casos de prueba distribuidos en tres
modulos funcionales:

| Modulo | Pruebas | ID |
|--------|---------|----|
| Autenticacion | 5 | A-01 a A-05 |
| Productos CRUD | 7 | P-01 a P-07 |
| Pedidos Admin | 3 | O-01 a O-03 |

Se implemento el patron Page Object Model (POM) con estado limpio
(localStorage.clear() + about:blank) para evitar interferencia entre pruebas, y
un sistema de reintentos automaticos (3 intentos) para elementos que requieren
espera de carga o animacion.

### 1.2 Ejecucion de pruebas iniciales

La suite completa se ejecuto exitosamente con 15/15 pruebas passing en
aproximadamente 60 segundos, estableciendo la linea base de funcionalidad del
sistema antes de cualquier intervencion.

```
  Autenticacion        5/5  passing
  Productos            7/7  passing
  Pedidos Admin        3/3  passing
  TOTAL               15/15 passing
```

### 1.3 Caracteristicas actuales detectadas

- Sistema funcional en Node.js + Express + MongoDB
- Frontend SPA con HTML, CSS y JavaScript vanilla
- Catalogo publico con busqueda de productos
- Carrito de compras funcional
- Panel administrativo basico
- Sin autenticacion real (solo comparacion de strings)
- Sin proteccion de rutas administrativas
- Contrasenas almacenadas en texto plano
- Sin validacion de datos en formularios
- Sin manejo de errores en operaciones asincronas

---

## 2. Analisis y determinacion de necesidades de mantenimiento

### 2.1 Metodologia de analisis

Se realizo una revision exhaustiva del codigo fuente en los siguientes archivos:

- `server.js` (backend completo: rutas, modelos, logica de negocio)
- `public/index.html` (frontend SPA completo)
- `seed.js` (poblacion de base de datos)
- `tests/` (suite de pruebas E2E)

### 2.2 Hallazgos identificados

Se identificaron 12 hallazgos (H-01 a H-12) clasificados por severidad:

#### Criticos (3)

| ID | Hallazgo | Impacto |
|----|----------|---------|
| H-01 | Contrasenas en texto plano | Cualquier acceso a la BD revela todas las contrasenas |
| H-02 | Admin maestro hardcodeado | Las credenciales estan visibles en el codigo fuente |
| H-03 | Rutas admin sin proteccion | Cualquier usuario puede acceder al panel administrativo |

#### Altos (3)

| ID | Hallazgo | Impacto |
|----|----------|---------|
| H-04 | Stock usa nombre en vez de _id | Descuento incorrecto si hay nombres similares |
| H-05 | Descuento fijo en 1 | Ignora la cantidad real solicitada |
| H-06 | Sin autenticacion real (JWT) | No hay sesiones, no hay control de acceso |

#### Medios (4)

| ID | Hallazgo | Impacto |
|----|----------|---------|
| H-07 | seed.js no crea admin | Dependencia de credenciales hardcodeadas |
| H-08 | Imagenes locales no servidas | Catalogo sin imagenes |
| H-09 | Sin validacion campos en producto | Datos invalidos pueden ingresar al sistema |
| H-10 | Sin validacion en registro | Correos invalidos o contrasenas debiles aceptados |

#### Bajos (2)

| ID | Hallazgo | Impacto |
|----|----------|---------|
| H-11 | Falta try/catch en frontend | Fallos silenciosos, mala UX |
| H-12 | Pruebas no cubren flujo compra | Riesgo de regresiones no detectadas |

---

## 3. Registro de peticiones de mantenimiento

### 3.1 Formato de peticiones

Se establecio una plantilla estandar para cada peticion de mantenimiento (PET)
con los siguientes campos:

- ID de peticion (PET-001 a PET-012)
- Hallazgo origen (H-01 a H-12)
- Severidad (Critico/Alto/Medio/Bajo)
- Solicitante y responsable asignado
- Fecha de registro y estado
- Descripcion del problema
- Archivos a modificar
- Criterios de aceptacion
- Evidencia de prueba

### 3.2 Peticiones registradas

| PET | Hallazgo | Severidad | Responsable | Archivos |
|-----|----------|-----------|-------------|----------|
| PET-001 | H-01 | Critico | ELIAS CARDONA | server.js, package.json |
| PET-002 | H-02 | Critico | ELIAS CARDONA | server.js, seed.js |
| PET-003 | H-03 | Critico | GUILLERMO NAVARRETE | server.js |
| PET-004 | H-04 | Alto | FABIAN HERRERA | server.js, index.html |
| PET-005 | H-05 | Alto | FABIAN HERRERA | server.js, index.html |
| PET-006 | H-06 | Alto | ELIAS CARDONA | server.js, index.html |
| PET-007 | H-07 | Medio | JENNIFER ESPARZA | seed.js |
| PET-008 | H-08 | Medio | JENNIFER ESPARZA | index.html |
| PET-009 | H-09 | Medio | FABIAN HERRERA | index.html |
| PET-010 | H-10 | Medio | GUILLERMO NAVARRETE | server.js |
| PET-011 | H-11 | Bajo | FABIAN HERRERA | index.html |
| PET-012 | H-12 | Bajo | JESUS MARENTES | tests/ |

### 3.3 Ubicacion

Cada peticion fue registrada en su archivo individual dentro de
`docs/peticiones/PET-XXX.md`, todos marcados como "Completado" al finalizar
la implementacion.

---

## 4. Planeacion general y detallada

### 4.1 Equipo de trabajo

| Nombre | Rol |
|--------|-----|
| ELIAS EDUARDO CARDONA RODRIGUEZ | Backend / Seguridad |
| JENNIFER ESPARZA CASTANEDA | Base de Datos / Infraestructura |
| GUILLERMO NAVARRETE VALDIVIA | Backend / Validacion |
| JESUS EMILIO MARENTES VEJAR | QA / Pruebas / Metricas |
| FABIAN HERRERA RODRIGUEZ | Frontend / Full-stack |

### 4.2 Asignacion por hallazgo

La distribucion de hallazgos por responsable se realizo considerando la
especialidad de cada miembro del equipo:

- **ELIAS CARDONA** (Seguridad): H-01 bcrypt, H-02 admin en BD, H-06 JWT
- **FABIAN HERRERA** (Frontend): H-04 stock _id, H-05 cantidad real, H-09 validacion
  producto, H-11 try/catch
- **GUILLERMO NAVARRETE** (Backend): H-03 middleware admin, H-10 validacion registro
- **JENNIFER ESPARZA** (BD/Infra): H-07 seed admin, H-08 placeholders imagenes
- **JESUS MARENTES** (QA): H-12 pruebas flujo cliente

### 4.3 Fases de ejecucion

#### Fase 1 - Seguridad (Dia 1-3)

Objetivo: Eliminar las vulnerabilidades criticas y altas del sistema.

| Tarea | Responsable | Duracion |
|-------|-------------|----------|
| PET-001: bcrypt en login y registro | ELIAS CARDONA | 1 dia |
| PET-002: Admin a BD | ELIAS CARDONA | 1 dia |
| PET-003: Middleware requireAdmin | GUILLERMO NAVARRETE | 1 dia |
| PET-006: JWT en autenticacion | ELIAS CARDONA | 2 dias |
| Pruebas post-fase | JESUS MARENTES | 1 hr |

#### Fase 2 - Funcionalidad (Dia 4-5)

Objetivo: Corregir errores en la logica de negocio de pedidos y stock.

| Tarea | Responsable | Duracion |
|-------|-------------|----------|
| PET-004: Stock por _id | FABIAN HERRERA | 1 dia |
| PET-005: Cantidad real en descuento | FABIAN HERRERA | 1 dia |
| PET-007: seed.js crea admin | JENNIFER ESPARZA | 1 dia |
| Pruebas post-fase | JESUS MARENTES | 1 hr |

#### Fase 3 - UX y Robustez (Dia 6-7)

Objetivo: Mejorar la experiencia de usuario y la robustez del sistema.

| Tarea | Responsable | Duracion |
|-------|-------------|----------|
| PET-008: Placeholders imagenes | JENNIFER ESPARZA | 1 dia |
| PET-009: Validacion formulario producto | FABIAN HERRERA | 1 dia |
| PET-010: Validacion registro | GUILLERMO NAVARRETE | 1 dia |
| PET-011: try/catch frontend | FABIAN HERRERA | 1 dia |
| Pruebas post-fase | JESUS MARENTES | 1 hr |

#### Fase 4 - Calidad (Dia 8)

Objetivo: Cobertura completa de pruebas E2E.

| Tarea | Responsable | Duracion |
|-------|-------------|----------|
| PET-012: Pruebas flujo cliente | JESUS MARENTES | 2 dias |
| Pruebas finales (18/18) | JESUS MARENTES | 1 hr |

### 4.4 Cronograma

| Dia | Actividad | Entregable |
|-----|-----------|------------|
| 1 | Pruebas iniciales + Analisis + PETs | TESTS.md, como-arreglarlo.md, 12 PETs |
| 2-3 | Fase 1: Seguridad (bcrypt, JWT, middleware) | server.js + index.html actualizados |
| 4 | Verificacion Fase 1 + Fase 2 | npm test 15/15 |
| 5 | Verificacion Fase 2 + Fase 3 | npm test 15/15 |
| 6 | Verificacion Fase 3 + Fase 4 | npm test 15/15 |
| 7 | Pruebas finales + Metricas | npm test 18/18 + METRICAS.md |
| 8 | Documentacion + Acta + Revision | README, MANUAL-USUARIO, ACTA, REVISION |

---

## 5. Ejecucion del mantenimiento

### 5.1 server.js (Backend)

Se implementaron las siguientes correcciones en el archivo principal del servidor:

**bcrypt (PET-001):** Se agrego la dependencia bcrypt y se modificaron las rutas
de registro y login para usar hash de contrasenas. En registro se usa
`bcrypt.hash(password, saltRounds)` y en login `bcrypt.compare(password, hash)`.

**Admin en BD (PET-002):** Se elimino la validacion hardcodeada de credenciales
admin del codigo. Ahora el administrador se autentica contra la base de datos
como cualquier otro usuario, con la diferencia del rol "admin" almacenado en BD.

**Middleware requireAdmin (PET-003):** Se creo la funcion middleware
`requireAdmin` que verifica la presencia y validez del token JWT en el header
`Authorization`, y confirma que el usuario tenga rol "admin". Se aplico a todas
las rutas bajo `/api/admin/*`.

**JWT (PET-006):** Se agrego la dependencia jsonwebtoken. La ruta de login genera
un token JWT firmado con `jwt.sign()` que incluye id, email y rol del usuario.
El token expira en 24 horas.

**Correccion stock (PET-004, PET-005):** Se modifico la logica de descuento de
stock para usar `_id` del producto en lugar de nombre, y para descontar la
cantidad real solicitada en lugar de una unidad fija.

**Validacion registro (PET-010):** Se agrego validacion de formato de email
(expresion regular basica) y longitud minima de contrasena (6 caracteres) en
la ruta POST /api/registro.

### 5.2 seed.js (Base de Datos)

**PET-007:** Se agrego la creacion del usuario administrador con bcrypt.hash().
Las credenciales son cesafrapu@gmail.com / 12345. Ademas de los 48 productos
existentes, ahora el seed crea el admin en la coleccion de usuarios.

### 5.3 public/index.html (Frontend)

**JWT storage (PET-006):** Se modifico el flujo de login para almacenar el token
JWT en localStorage junto con los datos de sesion. Todas las peticiones a rutas
admin incluyen el token en el header `Authorization: Bearer <token>`.

**Placeholders (PET-008):** Se implemento un sistema de placeholders por categoria.
Cuando la imagen de un producto no existe (error 404), se asigna un color y texto
representativo segun la categoria del producto (ej. "FRENOS" en rojo, "MOTOR" en
azul, "SUSPENSION" en verde, etc.).

**Validacion producto (PET-009):** Se agregaron validaciones en el formulario de
creacion/edicion de producto: nombre requerido (min. 3 caracteres), precio
requerido (> 0), stock requerido (>= 0), categoria requerida.

**try/catch (PET-011):** Todas las llamadas a fetch() fueron envueltas en bloques
try/catch con manejo de errores mediante alert() y/o console.error() segun el
contexto.

**Carrito corregido (PET-004, PET-005):** El carrito de compras ahora envia
`{ _id, cantidad }` al backend en lugar de `{ nombre, cantidad }`. El backend
descuenta la cantidad real del stock del producto correspondiente.

### 5.4 tests/ (Pruebas)

**ClientPage.js (PET-012):** Nuevo Page Object que encapsula la navegacion del
cliente: login como cliente, agregar productos al carrito, abrir carrito, pagar
y ver historial de pedidos.

**orders.test.js (PET-012):** Se agregaron 3 nuevas pruebas E2E dentro de un
describe block "Pedidos - Flujo Cliente":

- O-04: Cliente agrega producto al carrito
- O-05: Cliente completa compra y ve ticket
- O-06: Cliente ve historial de pedidos

**setup.js:** Se cambio BASE_URL de localhost a 127.0.0.1 para compatibilidad
con Chrome headless.

### 5.5 Archivos modificados (resumen)

| Archivo | Cambio principal | Lineas |
|---------|-----------------|--------|
| server.js | bcrypt, JWT, middleware, validacion, stock fix | 249 |
| public/index.html | JWT, placeholders, validaciones, try/catch, carrito | 608 |
| seed.js | Admin con bcrypt | 109 |
| tests/pages/ClientPage.js | Nuevo (flujo cliente) | 115 |
| tests/orders.test.js | 3 nuevas pruebas O-04 a O-06 | 162 |
| tests/setup.js | BASE_URL 127.0.0.1 | 89 |

---

## 6. Pruebas de codigo y resultados

### 6.1 Metodologia de verificacion

Para cada peticion de mantenimiento se creo un reporte de verificacion
(VER-001 a VER-012) con los siguientes criterios:

1. La correccion fue implementada en los archivos correspondientes
2. La suite completa `npm test` pasa sin errores
3. Existe una prueba especifica que valida la correccion (o se cubre por pruebas existentes)

### 6.2 Resultados por verificacion

| VER | PET | Hallazgo | Resultado |
|-----|-----|----------|-----------|
| VER-001 | PET-001 | H-01 bcrypt | Aprobado |
| VER-002 | PET-002 | H-02 admin BD | Aprobado |
| VER-003 | PET-003 | H-03 middleware | Aprobado |
| VER-004 | PET-004 | H-04 stock _id | Aprobado |
| VER-005 | PET-005 | H-05 cantidad real | Aprobado |
| VER-006 | PET-006 | H-06 JWT | Aprobado |
| VER-007 | PET-007 | H-07 seed admin | Aprobado |
| VER-008 | PET-008 | H-08 placeholders | Aprobado |
| VER-009 | PET-009 | H-09 validacion producto | Aprobado |
| VER-010 | PET-010 | H-10 validacion registro | Aprobado |
| VER-011 | PET-011 | H-11 try/catch | Aprobado |
| VER-012 | PET-012 | H-12 pruebas cliente | Aprobado |

### 6.3 Resultado final de pruebas

```
  Autenticacion - Registro e Inicio de Sesion      5/5  [OK]
  Pedidos - Dashboard Admin                        3/3  [OK]
  Pedidos - Flujo Cliente                          3/3  [OK]
  Productos - CRUD y Visualizacion                 7/7  [OK]
  ------------------------------------------------------
  TOTAL                                           18/18 [OK]
```

Las 18 pruebas pasan exitosamente en aproximadamente 2 minutos. No se detectaron
pruebas flaky (0% de flakiness).

---

## 7. Actualizacion en documentacion

### 7.1 Documentos actualizados

**README.md:** Se actualizo con descripcion del proyecto, tecnologias,
instrucciones de instalacion y ejecucion, credenciales, guia de pruebas,
estructura del proyecto, funcionalidades y equipo de desarrollo.

**TESTS.md (v2.0 -> v3.0):** Se actualizo el plan de pruebas con los nuevos
casos O-04 a O-06, metricas post-mantenimiento, resultados actualizados
(18/18 passing) y documentacion del nuevo Page Object ClientPage.js.

### 7.2 Documentos creados

**MANUAL-USUARIO.md:** Guia basica de uso del sistema con instrucciones para
crear cuenta, iniciar sesion, roles de usuario, catalogo, carrito de compras,
historial de pedidos y panel de administracion.

**docs/REQUISITOS.md:** Documento de requisitos del sistema incluyendo
requisitos de software (Node.js 18+, MongoDB, Chrome 148+), dependencias de
produccion y desarrollo, configuracion de base de datos y variables de entorno.

### 7.3 Estructura final de documentacion

```
REFA-GALLEGOS/
├── README.md                  # Presentacion del proyecto
├── MANUAL-USUARIO.md          # Guia de usuario
├── TESTS.md                   # Plan de pruebas v3.0
├── PLAN-MANTENIMIENTO.md      # Plan de mantenimiento
├── como-arreglarlo.md         # Analisis de hallazgos
├── docs/
│   ├── REQUISITOS.md          # Requisitos del sistema
│   ├── METRICAS.md            # Metricas de mantenibilidad
│   ├── ACTA-LIBERACION.md     # Acta de liberacion
│   ├── REVISION-FINAL.md      # Revision final
│   ├── DIAGRAMA-ARQUITECTURA.md # Diagrama de arquitectura
│   ├── peticiones/            # PET-001 a PET-012
│   └── verificaciones/        # VER-001 a VER-012
```

---

## 8. Parametros o Caracteristicas de metricas (Mantenibilidad)

### 8.1 Caracteristicas de mantenibilidad ISO/IEC 25000 (Métrica 3)

De acuerdo con el estandar ISO/IEC 25000 (SQuaRE), la mantenibilidad del
software se evalua a traves de cinco subcaracteristicas. A continuacion se
describe como cada una fue aplicada y evaluada en el presente mantenimiento.

### 8.1.1 Trazabilidad (Traceability)

Capacidad de rastrear un elemento del software hacia sus requisitos o
hallazgos de origen.

**Aplicacion en el proyecto:**

- Cada hallazgo (H-01 a H-12) esta vinculado a su peticion de mantenimiento
  (PET-001 a PET-012) mediante una relacion 1:1 documentada en los
  encabezados de cada PET.
- Cada PET tiene su correspondiente verificacion (VER-001 a VER-012) que
  confirma la correccion.
- El plan de mantenimiento (PLAN-MANTENIMIENTO.md) mapea cada hallazgo al
  responsable, archivos modificados y fase de ejecucion.
- Los casos de prueba E2E (A-01 a A-05, P-01 a P-07, O-01 a O-06) estan
  documentados en TESTS.md con trazabilidad a los modulos funcionales.
- Los commits en git siguen el formato `fix: PET-00X descripcion`.

```
Hallazgo (H-0X) --> PET-0X (peticion) --> Implementacion --> VER-0X (verificacion) --> Prueba E2E
```

### 8.1.2 Analizabilidad (Analysability)

Capacidad de diagnosticar deficiencias o causas de fallo en el software.

**Aplicacion en el proyecto:**

- **Analisis de codigo fuente:** Se reviso manualmente cada archivo del
  proyecto (server.js, index.html, seed.js, tests/) identificando 12
  hallazgos con severidad asignada.
- **Pruebas E2E como herramienta de diagnostico:** La suite de 18 pruebas
  permite detectar regresiones inmediatamente. Si una prueba falla, el
  nombre del test y el Page Object senalan el modulo y la funcionalidad
  afectada.
- **Manejo de errores:** Todas las operaciones fetch en el frontend estan
  envueltas en try/catch con mensajes descriptivos (console.error + alert).
- **Logs del servidor:** Express imprime en consola los errores de rutas,
  conexion a MongoDB y validaciones fallidas.
- **Screenshots automaticas:** Las pruebas E2E generan capturas de pantalla
  automaticamente cuando fallan, facilitando el diagnostico visual.

**Evaluacion pre vs post:**

| Aspecto | Pre-mantenimiento | Post-mantenimiento |
|---------|-------------------|--------------------|
| Errores capturados en frontend | No (sin try/catch) | Si (todos los fetch) |
| Mensajes de error descriptivos | No | Si |
| Screenshots en fallo E2E | No | Si |
| Logs de servidor con contexto | Parcial | Completo |

### 8.1.3 Modificabilidad (Modifiability)

Capacidad de implementar cambios en el software de manera eficiente.

**Aplicacion en el proyecto:**

- **Arquitectura modular:** El backend (server.js) separa rutas, modelos y
  middleware. El frontend centraliza la logica en index.html con funciones
  por responsabilidad. Los Page Objects encapsulan la interaccion con el
  navegador.
- **Centralizacion de selectores:** Los selectores CSS/XPath estan definidos
  exclusivamente en los Page Objects (tests/pages/). Un cambio en la interfaz
  solo requiere actualizar el Page Object correspondiente, no cada prueba.
- **Variables de entorno:** Datos sensibles como JWT_SECRET y MONGO_URI
  estan centralizados en variables de entorno en lugar de dispersos en el
  codigo.
- **Dependencias externas separadas:** Las funcionalidades de seguridad
  (bcrypt, jsonwebtoken) se implementaron como modulos npm independientes,
  facilitando actualizaciones futuras.

**Evaluacion pre vs post:**

| Aspecto | Pre-mantenimiento | Post-mantenimiento |
|---------|-------------------|--------------------|
| Centralizacion de configuracion | No | Si (variables entorno) |
| Modularidad (middleware separado) | No | Si (requireAdmin) |
| Page Objects para pruebas | 4 | 5 (+ClientPage.js) |
| Separacion de responsabilidades | Baja | Media-Alta |

### 8.1.4 Estabilidad (Stability)

Capacidad de evitar efectos inesperados ante modificaciones.

**Aplicacion en el proyecto:**

- **Pruebas de regresion:** La suite completa de 18 pruebas E2E se ejecuta
  despues de cada fase de mantenimiento para garantizar que las correcciones
  no introdujeron nuevos errores. Las pruebas cubren autenticacion, productos,
  pedidos admin y flujo cliente.
- **Ejecucion post-fase documentada:** Cada fase de mantenimiento incluyo
  una ejecucion de `npm test` con resultados documentados en los VER
  correspondientes.
- **0% flakiness:** Ninguna prueba presenta comportamiento no-deterministico.
  La implementacion de estado limpio (localStorage.clear() + about:blank)
  evita interferencias entre pruebas.
- **Manejo de alertas:** El afterEach en las pruebas descarta alertas
  residuales que podrian bloquear la siguiente prueba.

```
Fase 1 --> npm test (15/15) --> Estable
Fase 2 --> npm test (15/15) --> Estable
Fase 3 --> npm test (15/15) --> Estable
Fase 4 --> npm test (18/18) --> Estable
```

### 8.1.5 Facilidad de prueba (Testability)

Capacidad de probar el software de manera efectiva.

**Aplicacion en el proyecto:**

- **Suite automatizada E2E:** 18 pruebas cubren 4 modulos funcionales:
  autenticacion (5), productos (7), pedidos admin (3), flujo cliente (3).
- **Page Object Model:** 5 Page Objects encapsulan la interaccion con la
  interfaz, permitiendo reutilizar metodos de navegacion entre pruebas.
- **Comandos npm dedicados:**
  - `npm test` - Suite completa (18 pruebas, ~2 min)
  - `npm run test:auth` - Solo autenticacion
  - `npm run test:products` - Solo productos
  - `npm run test:orders` - Solo pedidos
- **Headless mode:** Las pruebas se ejecutan en Chrome headless para CI,
  pero pueden cambiarse a modo visual comentando una linea en setup.js.
- **Reintentos automaticos:** waitAndFind implementa 3 reintentos para
  elementos que requieren carga asincrona.

**Evaluacion pre vs post:**

| Aspecto | Pre-mantenimiento | Post-mantenimiento |
|---------|-------------------|--------------------|
| Total pruebas E2E | 15 | 18 |
| Modulos cubiertos | 3 | 4 |
| Page Objects | 4 | 5 |
| Comandos npm | 2 | 4 |
| Tiempo de ejecucion | ~60s | ~2m |

### 8.2 Diagrama de aplicacion de mantenibilidad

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

### 8.3 Resumen de evolucion por caracteristica

| Caracteristica ISO | Pre-mantenimiento | Post-mantenimiento | Mejora |
|--------------------|-------------------|--------------------|--------|
| Trazabilidad | Ninguna trazabilidad documentada | 12 hallazgos -> 12 PET -> 12 VER -> 18 pruebas | Alta |
| Analizabilidad | Sin try/catch, sin logs, sin screenshots | try/catch total, logs descriptivos, screenshots en fallo | Alta |
| Modificabilidad | Sin middleware, sin POM completo, config hardcodeada | requireAdmin, 5 PO, variables de entorno | Media-Alta |
| Estabilidad | Sin pruebas de regresion post-cambios | 4 ejecuciones de npm test post-fase, 0% flakiness | Alta |
| Facilidad de prueba | 15 pruebas, 3 modulos, 2 comandos npm | 18 pruebas, 4 modulos, 4 comandos npm | Media |

### 8.4 Metricas cuantitativas complementarias

| # | Metrica | Herramienta | Linea base | Post-MTO |
|---|---------|-------------|------------|----------|
| M1 | Lineas de codigo totales | wc -l | ~1,500 | 1,810 |
| M2 | Deuda tecnica (hallazgos) | Analisis manual | 12 | 0 |
| M3 | Pruebas passing | npm test | 15/15 (100%) | 18/18 (100%) |
| M4 | Tiempo de ejecucion | Mocha spec | ~60s | ~2m |
| M5 | Flakiness | Observacion | 0% | 0% |
| M6 | Cobertura de modulos | Revisión manual | 3/3 | 4/4 |

Las metricas cuantitativas confirman la mejora cualitativa descrita en las
subcaracteristicas ISO. El incremento en lineas de codigo (+20.6%) y tiempo
de ejecucion (+100%) es proporcional a las mejoras incorporadas y esta dentro
de los parametros aceptables. La deuda tecnica se redujo a cero, la cobertura
de modulos aumento a 4/4 y la suite de pruebas se mantiene al 100% de aprobacion
sin flakiness.

---

## 9. Acta de liberacion

### ACTA DE LIBERACION - Mantenimiento Refaccionaria Gallegos

**Version del sistema:** v2.0.0
**Fecha de liberacion:** 02/06/2026

**Alcance:** Mantenimiento correctivo y preventivo cubriendo 12 hallazgos
(H-01 a H-12) en 4 fases: Seguridad, Funcionalidad, UX/Robustez y Calidad.

**Hallazgos resueltos:**

| Severidad | Resueltos |
|-----------|-----------|
| Criticos | 3/3 |
| Altos | 3/3 |
| Medios | 4/4 |
| Bajos | 2/2 |
| Total | 12/12 |

**Resultados de pruebas:** 18/18 passing (100%)

**Documentacion entregada:**
- README.md, MANUAL-USUARIO.md, TESTS.md
- PLAN-MANTENIMIENTO.md, como-arreglarlo.md
- 12 PET en docs/peticiones/
- 12 VER en docs/verificaciones/
- docs/METRICAS.md, docs/ACTA-LIBERACION.md, docs/REVISION-FINAL.md
- docs/REQUISITOS.md, docs/DIAGRAMA-ARQUITECTURA.md

**Firmas:**

| Nombre | Rol |
|--------|-----|
| JESUS EMILIO MARENTES VEJAR | QA / Lider de Pruebas |
| ELIAS EDUARDO CARDONA RODRIGUEZ | Desarrollador Backend |
| JENNIFER ESPARZA CASTANEDA | Desarrolladora BD |
| GUILLERMO NAVARRATE VALDIVIA | Desarrollador Backend |
| FABIAN HERRERA RODRIGUEZ | Desarrollador Full-stack |

---

## 10. Revision o Evaluacion de SW con correcciones aplicadas

### 10.1 Resultados por area

| Area | Hallazgos | Estatus |
|------|-----------|---------|
| Seguridad (bcrypt, JWT, middleware, admin BD) | H-01, H-02, H-03, H-06 | Aprobado |
| Funcionalidad (stock _id, cantidad real) | H-04, H-05 | Aprobado |
| Base de datos (seed admin) | H-07 | Aprobado |
| Frontend/UX (placeholders, validacion producto) | H-08, H-09 | Aprobado |
| Validaciones (registro) | H-10 | Aprobado |
| Robustez (try/catch) | H-11 | Aprobado |
| Pruebas (flujo cliente) | H-12 | Aprobado |

### 10.2 Checklist de verificacion final

- [OK] Todos los PET en estado "Completado"
- [OK] npm test pasa al 100% (18/18)
- [OK] No hay contrasenas en texto plano
- [OK] No hay admin hardcodeado
- [OK] Las rutas admin requieren autenticacion JWT
- [OK] El stock se descuenta por _id y cantidad real
- [OK] Los formularios tienen validacion frontend y backend
- [OK] Todas las operaciones fetch tienen try/catch
- [OK] El flujo cliente esta cubierto por pruebas E2E
- [OK] La documentacion esta actualizada
- [OK] El acta de liberacion esta firmada
- [OK] Las metricas estan documentadas

### 10.3 Veredicto

**APROBADO** - El sistema cumple con todos los criterios de aceptacion definidos
en el plan de mantenimiento. Los 12 hallazgos han sido corregidos y verificados,
la suite de pruebas E2E pasa al 100% (18/18), la deuda tecnica se redujo a cero
y la documentacion se encuentra completa y actualizada para entrega al cliente.
