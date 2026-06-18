---
marp: true
theme: uncover
class:
  - lead
  - invert
paginate: true
---

# **Proceso de Mantenimiento de Software**
## Refaccionaria Gallegos

**JESUS EMILIO MARENTES VEJAR** - QA / Lider de Pruebas
02/06/2026

---

# Introduccion y Objetivos

**Que es el sistema?**
Sistema web para gestion de inventario, pedidos y clientes de Refaccionaria Gallegos.
Desarrollado en Node.js + Express + MongoDB con frontend SPA vanilla.

**Que se hizo?**
Proceso completo de mantenimiento en 10 puntos: desde pruebas iniciales y analisis
de 12 hallazgos hasta la correccion, verificacion y liberacion final.

**Objetivo del mantenimiento**
Corregir vulnerabilidades de seguridad, errores funcionales y mejorar la calidad
general del software, eliminando la deuda tecnica identificada.

---

# Equipo de trabajo

| Nombre | Rol | Hallazgos asignados |
|--------|-----|---------------------|
| ELIAS EDUARDO CARDONA RODRIGUEZ | Backend / Seguridad | H-01, H-02, H-06 |
| JENNIFER ESPARZA CASTANEDA | Base de Datos / Infraestructura | H-07, H-08 |
| GUILLERMO NAVARRETE VALDIVIA | Backend / Validacion | H-03, H-10 |
| JESUS EMILIO MARENTES VEJAR | QA / Pruebas / Metricas | H-12, coordinacion |
| FABIAN HERRERA RODRIGUEZ | Frontend / Full-stack | H-04, H-05, H-09, H-11 |

---

# 1. Pruebas iniciales

Suite E2E automatizada con **Mocha + Chai + Selenium WebDriver** (Chrome headless).

| Modulo | Pruebas | IDs | Resultado |
|--------|---------|-----|-----------|
| Autenticacion | 5 | A-01 a A-05 | 5/5 |
| Productos CRUD | 7 | P-01 a P-07 | 7/7 |
| Pedidos Admin | 3 | O-01 a O-03 | 3/3 |
| **TOTAL** | **15** | | **15/15 (100%)** |

```
Patron POM (Page Object Model) con estado limpio
  - 4 Page Objects: Login, Register, Home, AdminDashboard
  - localStorage.clear() + about:blank entre pruebas
  - 3 reintentos automaticos en waitAndFind
```

---

# 2. Hallazgos identificados

12 hallazgos clasificados por severidad:

| Severidad | Cantidad | IDs |
|-----------|----------|-----|
| **Critico** | 3 | H-01, H-02, H-03 |
| **Alto** | 3 | H-04, H-05, H-06 |
| **Medio** | 4 | H-07, H-08, H-09, H-10 |
| **Bajo** | 2 | H-11, H-12 |

**Top 3 criticos:**
- H-01: Contrasenas en texto plano
- H-02: Admin maestro hardcodeado en codigo fuente
- H-03: Rutas admin sin proteccion (sin middleware)

---

# 3. Peticiones y Planeacion

12 Peticiones de Mantenimiento (PET-001 a PET-012):

| PET | Hallazgo | Responsable | Archivos |
|-----|----------|-------------|----------|
| PET-001 | H-01 bcrypt | ELIAS CARDONA | server.js |
| PET-002 | H-02 admin BD | ELIAS CARDONA | server.js, seed.js |
| PET-003 | H-03 middleware | GUILLERMO NAVARRETE | server.js |
| PET-004 | H-04 stock _id | FABIAN HERRERA | server.js, index.html |
| PET-005 | H-05 cantidad | FABIAN HERRERA | server.js, index.html |
| PET-006 | H-06 JWT | ELIAS CARDONA | server.js, index.html |

---

# Planeacion por fases

| Fase | Area | Hallazgos | Duracion |
|------|------|-----------|----------|
| **Fase 1** - Seguridad | Autenticacion y acceso | H-01, H-02, H-03, H-06 | Dias 1-3 |
| **Fase 2** - Funcionalidad | Logica de negocio | H-04, H-05, H-07 | Dias 4-5 |
| **Fase 3** - UX/Robustez | Frontend y validaciones | H-08, H-09, H-10, H-11 | Dias 6-7 |
| **Fase 4** - Calidad | Pruebas E2E | H-12 | Dia 8 |

Cada fase con verificacion post-ejecucion mediante `npm test`.

---

# 4. Ejecucion del mantenimiento

**server.js (+27 lineas):**
- bcrypt para hash de contrasenas
- JWT para autenticacion con tokens
- Middleware requireAdmin para rutas protegidas
- Correccion de stock (usa _id y cantidad real)
- Validacion de registro (email y password)

**public/index.html (+108 lineas):**
- JWT storage en localStorage
- Placeholders de imagenes por categoria
- Validacion de campos en formulario de producto
- try/catch en todas las operaciones fetch
- Carrito corrige _id y cantidad

---

# Ejecucion (cont.)

**seed.js (+30 lineas):**
- Creacion de admin con bcrypt.hash()
- 48 productos + 1 admin

**Tests (nuevos):**
- ClientPage.js (115 lineas) - Page Object flujo cliente
- orders.test.js - 3 nuevas pruebas O-04 a O-06
- setup.js - BASE_URL actualizado a 127.0.0.1

```
Archivos modificados: 6
Total lineas: ~1,500 -> 1,810 (+20.6%)
```

---

# 5. Resultados de pruebas

12 Verificaciones (VER-001 a VER-012) - todas **APROBADAS**:

| VER | PET | Que verifica | Resultado |
|-----|-----|-------------|-----------|
| VER-001 | PET-001 | bcrypt implementado | Aprobado |
| VER-002 | PET-002 | admin en BD | Aprobado |
| VER-003 | PET-003 | middleware requireAdmin | Aprobado |
| VER-004 | PET-004 | stock usa _id | Aprobado |
| VER-005 | PET-005 | descuento cantidad real | Aprobado |
| VER-006 | PET-006 | JWT funcional | Aprobado |
| VER-007 | PET-007 | seed crea admin | Aprobado |
| VER-008 | PET-008 | placeholders imagenes | Aprobado |

---

# Resultados de pruebas (cont.)

| VER | PET | Que verifica | Resultado |
|-----|-----|-------------|-----------|
| VER-009 | PET-009 | validacion campos producto | Aprobado |
| VER-010 | PET-010 | validacion registro | Aprobado |
| VER-011 | PET-011 | try/catch frontend | Aprobado |
| VER-012 | PET-012 | pruebas flujo cliente | Aprobado |

**Suite final: 18/18 passing**

```
Autenticacion        5/5  [OK]
Productos            7/7  [OK]
Pedidos Admin        3/3  [OK]
Flujo Cliente        3/3  [OK]
-----------------------
TOTAL               18/18 [OK]
```

---

# 6. Metricas de Mantenibilidad (ISO 25000)

```mermaid
graph TB
    subgraph ISO["MANTENIBILIDAD ISO/IEC 25000"]
        direction TB
        subgraph TRZ["TRAZABILIDAD"]
            T1["H-01 a H-12"] --> T2["PET-001 a PET-012"] --> T3["VER-001 a VER-012"] --> T4["18 pruebas E2E"]
        end
        subgraph ANL["ANALIZABILIDAD"]
            A1["try/catch en fetch"] --- A2["Logs servidor"] --- A3["Screenshots fallo"]
        end
        subgraph MOD["MODIFICABILIDAD"]
            M1["Middleware separado"] --- M2["5 Page Objects"] --- M3["Variables entorno"]
        end
        subgraph EST["ESTABILIDAD"]
            E1["4 rondas npm test"] --- E2["0% flakiness"]
        end
        subgraph TST["FACILIDAD DE PRUEBA"]
            S1["18 pruebas"] --- S2["4 comandos npm"] --- S3["3 reintentos"]
        end
    end
    TRZ --> ANL --> MOD --> EST --> TST
```

---

# Evolucion de metricas

| Indicador | Pre-MTO | Post-MTO | Variacion |
|-----------|---------|----------|-----------|
| Pruebas passing | 15/15 | 18/18 | +3 pruebas |
| Hallazgos criticos | 3 | 0 | -100% |
| Hallazgos altos | 3 | 0 | -100% |
| Hallazgos medios | 4 | 0 | -100% |
| Hallazgos bajos | 2 | 0 | -100% |
| **Deuda tecnica total** | **12** | **0** | **-100%** |
| Cobertura modulos | 3/3 | 4/4 | +1 modulo |
| LOC totales | ~1,500 | 1,810 | +20.6% |

---

# Conclusiones

**Resultados:**
- 12 hallazgos corregidos (3 criticos, 3 altos, 4 medios, 2 bajos)
- 18/18 pruebas E2E pasando al 100%
- 0% flakiness, 0 deuda tecnica
- Deuda tecnica reducida a cero

**Mejoras principales:**
- Seguridad: bcrypt, JWT, middleware de proteccion de rutas
- Funcionalidad: stock corregido (usa _id y cantidad real)
- UX: placeholders, validaciones frontend y backend, try/catch
- Calidad: pruebas de flujo cliente (O-04 a O-06)

**Veredicto: APROBADO**
El sistema queda en condiciones optimas para entrega al cliente.

---

# Gracias

**Documentacion generada:**
- `README.md` - Presentacion del proyecto
- `MANUAL-USUARIO.md` - Guia de usuario
- `TESTS.md` - Plan de pruebas v3.0
- `PLAN-MANTENIMIENTO.md` - Plan detallado
- `como-arreglarlo.md` - Analisis de hallazgos
- `docs/METRICAS.md` - Metricas ISO 25000
- `docs/ACTA-LIBERACION.md` - Acta de entrega
- `docs/REVISION-FINAL.md` - Evaluacion final
- `docs/DIAGRAMA-ARQUITECTURA.md` - Arquitectura del sistema
- `docs/ENTREGA-FINAL.pdf` - Reporte completo
