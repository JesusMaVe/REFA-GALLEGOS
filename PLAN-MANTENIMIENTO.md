# Plan de Mantenimiento  -  Refaccionaria Gallegos

**Objetivo:** Ejecutar el proceso completo de mantenimiento de software en 10 etapas, desde la evaluación inicial hasta la liberación final, cubriendo los 12 hallazgos (H-01 a H-12) identificados en el análisis del sistema.

**Equipo:**

| Nombre | Rol |
|--------|-----|
| ELIAS EDUARDO CARDONA RODRÍGUEZ | Backend / Seguridad |
| JENNIFER ESPARZA CASTAÑEDA | Base de Datos / Infraestructura |
| GUILLERMO NAVARRETE VALDIVIA | Backend / Validación |
| JESÚS EMILIO MARENTES VEJAR | QA / Pruebas / Métricas |
| FABIÁN HERRERA RODRÍGUEZ | Frontend / Full-stack |

---

## Asignación de Hallazgos por Responsable

| ID | Hallazgo | Severidad | Responsable | Archivos a Modificar |
|----|----------|-----------|-------------|---------------------|
| H-01 | Contraseñas en texto plano | Crítico | ELIAS CARDONA | `server.js`, `package.json` (+bcrypt) |
| H-02 | Admin maestro hardcodeado | Crítico | ELIAS CARDONA | `server.js`, `seed.js`, `.env` (nuevo) |
| H-03 | Rutas admin sin protección | Crítico | GUILLERMO NAVARRETE | `server.js`, `package.json` (+jsonwebtoken) |
| H-06 | Sin autenticación real (JWT) | Alto | ELIAS CARDONA | `server.js`, `public/index.html`, `package.json` |
| H-04 | Stock usa `nombre` en vez de `_id` | Alto | FABIÁN HERRERA | `server.js`, `public/index.html` |
| H-05 | Descuento fijo en 1 (ignora cantidad) | Alto | FABIÁN HERRERA | `server.js`, `public/index.html` |
| H-07 | seed.js no crea usuario admin | Medio | JENNIFER ESPARZA | `seed.js`, `package.json` (+bcrypt) |
| H-08 | Imágenes locales no servidas | Medio | JENNIFER ESPARZA | `public/index.html`, `public/PRODUCTOS/` (nuevo) |
| H-09 | Sin validación campos en producto | Medio | FABIÁN HERRERA | `public/index.html` |
| H-10 | Sin validación en registro | Medio | GUILLERMO NAVARRETE | `server.js` |
| H-11 | Falta try/catch en frontend | Bajo | FABIÁN HERRERA | `public/index.html` |
| H-12 | Pruebas no cubren flujo compra | Bajo | JESÚS MARENTES | `tests/orders.test.js`, `tests/pages/ClientPage.js` (nuevo) |

---

## Punto 1: Pruebas realizadas al SW para determinar características actuales

**Estado:** [OK] Completo (TESTS.md + 15 casos E2E)

**Responsable:** JESÚS MARENTES

| Actividad | Duración | Entregable |
|-----------|----------|------------|
| Verificar que los 15 tests E2E pasan correctamente | 1 hr | `npm test` output validado |
| Documentar línea base de características actuales | 1 hr | Sección "Estado actual" en `TESTS.md` |

---

## Punto 2: Análisis y determinación de necesidades de mantenimiento

**Estado:** [OK] Completo (como-arreglarlo.md con 12 hallazgos)

**Responsable:** JESÚS MARENTES

| Actividad | Duración | Entregable |
|-----------|----------|------------|
| Revisar y actualizar `como-arreglarlo.md` con severidades definitivas | 1 hr | `como-arreglarlo.md` v2.0 |
| Validar que los 12 hallazgos cubren todas las areas del código | 30 min | Checklist de cobertura |
| Agregar dependencias faltantes al análisis (bcrypt, jsonwebtoken) | 30 min | Análisis actualizado |

---

## Punto 3: Registro de peticiones de mantenimiento

**Estado:** [OK] Completo

**Responsable:** TODOS (cada quien registra sus asignaciones)

Formato de cada petición (crear archivo `docs/peticiones/`):

```
docs/peticiones/
├── PET-001.md  (H-01 - ELIAS)
├── PET-002.md  (H-02 - ELIAS)
├── PET-003.md  (H-03 - GUILLERMO)
├── PET-004.md  (H-04 - FABIÁN)
├── PET-005.md  (H-05 - FABIÁN)
├── PET-006.md  (H-06 - ELIAS)
├── PET-007.md  (H-07 - JENNIFER)
├── PET-008.md  (H-08 - JENNIFER)
├── PET-009.md  (H-09 - FABIÁN)
├── PET-010.md  (H-10 - GUILLERMO)
├── PET-011.md  (H-11 - FABIÁN)
├── PET-012.md  (H-12 - JESÚS)
```

Plantilla para cada petición:

```markdown
# PET-00X: [Título del hallazgo]

**Hallazgo origen:** H-0X
**Severidad:** [Crítico/Alto/Medio/Bajo]
**Solicitante:** JESÚS MARENTES (QA)
**Responsable:** [Nombre del asignado]
**Fecha de registro:** DD/MM/2026
**Estado:** Pendiente

## Descripción
[Descripción del problema]

## Archivos a modificar
- `ruta/archivo.js`

## Criterios de aceptación
1. [Condición que debe cumplirse]
2. [...]

## Evidencia de prueba
- [ ] Prueba unitaria o E2E específica pasa
- [ ] `npm test` completo pasa
```

**Actividades:**

| Actividad | Duración | Responsable |
|-----------|----------|-------------|
| Crear carpeta `docs/peticiones/` | 15 min | JESÚS MARENTES |
| Crear PET-001 y PET-002 (H-01, H-02) | 30 min | ELIAS CARDONA |
| Crear PET-003 (H-03) | 15 min | GUILLERMO NAVARRETE |
| Crear PET-004, PET-005 (H-04, H-05) | 30 min | FABIÁN HERRERA |
| Crear PET-006 (H-06) | 15 min | ELIAS CARDONA |
| Crear PET-007, PET-008 (H-07, H-08) | 30 min | JENNIFER ESPARZA |
| Crear PET-009, PET-010, PET-011 (H-09, H-10, H-11) | 30 min | FABIÁN / GUILLERMO |
| Crear PET-012 (H-12) | 15 min | JESÚS MARENTES |

---

## Punto 4: Planeación general y detallada

**Estado:** [OK] Completo

**Responsable:** JESÚS MARENTES (coordinación)

El plan de ejecución se organiza en 4 fases secuenciales:

### Fase 1  -  Seguridad (Días 1-3)

| Tarea | Responsable | Duración | Entregable |
|-------|-------------|----------|------------|
| PET-001: Implementar bcrypt en login y registro | ELIAS CARDONA | 1 día | `server.js` actualizado |
| PET-002: Mover admin a BD + variables de entorno | ELIAS CARDONA | 1 día | `server.js` + `.env` + `seed.js` |
| PET-003: Middleware de autenticación en rutas admin | GUILLERMO NAVARRETE | 1 día | `server.js` con `requireAdmin` |
| PET-006: Implementar JWT en login | ELIAS CARDONA | 2 días | `server.js` + `index.html` con tokens |
| Pruebas post-fase: `npm test` (15/15) | JESÚS MARENTES | 1 hr | Reporte de resultados |

### Fase 2  -  Funcionalidad (Días 4-5)

| Tarea | Responsable | Duración | Entregable |
|-------|-------------|----------|------------|
| PET-004: Usar `_id` en lugar de nombre para stock | FABIÁN HERRERA | 1 día | `server.js` + `index.html` |
| PET-005: Descontar cantidad real del stock | FABIÁN HERRERA | 1 día | `server.js` + `index.html` |
| PET-007: seed.js crea admin en BD | JENNIFER ESPARZA | 1 día | `seed.js` actualizado |
| Pruebas post-fase: `npm test` (15/15) | JESÚS MARENTES | 1 hr | Reporte |

### Fase 3  -  UX y Robustez (Días 6-7)

| Tarea | Responsable | Duración | Entregable |
|-------|-------------|----------|------------|
| PET-008: Servir imágenes locales o placeholders | JENNIFER ESPARZA | 1 día | `public/PRODUCTOS/` + `index.html` |
| PET-009: Validar campos en creación de producto | FABIÁN HERRERA | 1 día | `index.html` con validaciones |
| PET-010: Validar email y password en registro | GUILLERMO NAVARRETE | 1 día | `server.js` con validaciones |
| PET-011: try/catch en todos los fetch | FABIÁN HERRERA | 1 día | `index.html` |
| Pruebas post-fase: `npm test` (15/15) | JESÚS MARENTES | 1 hr | Reporte |

### Fase 4  -  Calidad (Día 8)

| Tarea | Responsable | Duración | Entregable |
|-------|-------------|----------|------------|
| PET-012: Agregar pruebas de flujo cliente (O-04 a O-06) | JESÚS MARENTES | 2 días | `tests/orders.test.js` + `tests/pages/ClientPage.js` |
| Pruebas post-fase: `npm test` (18/18) | JESÚS MARENTES | 1 hr | Reporte |

---

## Punto 5: Ejecución del mantenimiento

**Estado:** [OK] Completo (12 PET implementados)

Ejecutar cada fase del Punto 4 en orden. Cada responsable:

1. Toma la rama `main` o crea una rama `fix/PET-00X`
2. Implementa la corrección según la solución documentada en `como-arreglarlo.md`
3. Ejecuta `npm test` localmente para verificar que no rompe nada
4. Actualiza el estado en el archivo PET-00X.md a "Completado"
5. Commitea: `git add . && git commit -m "fix: PET-00X descripción"`
6. Marca la tarea como completada en este plan

---

## Punto 6: Pruebas de código y resultados para verificar corrección

**Estado:** [OK] Completo (12 VER creados, todos Aprobado)

**Responsable:** JESÚS MARENTES

Después de cada fase, ejecutar:

```bash
npm run seed    # Repoblar BD
npm test        # Suite completo
```

Para cada PET, crear un mini-reporte en `docs/verificaciones/`:

```
docs/verificaciones/
├── VER-001.md  (verificación H-01)
├── VER-002.md  (verificación H-02)
└── ...
```

Plantilla:

```markdown
# VER-00X: Verificación PET-00X

**PET asociado:** PET-00X
**Hallazgo:** H-0X
**Fecha:** DD/MM/2026
**Verificador:** JESÚS MARENTES

## Resultados
- [ ] Corrección implementada: [Sí/No]
- [ ] `npm test` pasa: [Sí/No]
- [ ] Prueba específica creada: [Sí/No]

## Evidencia
```
[Pegar output de npm test]
```

## Veredicto
[Aprobado / Rechazado  -  motivo]
```

---

## Punto 7: Actualización en documentación para preparar entrega a cliente

**Estado:** [OK] Completo

**Responsable:** JENNIFER ESPARZA

| Actividad | Duración | Entregable |
|-----------|----------|------------|
| Actualizar `README.md` con nueva funcionalidad y dependencias | 1 hr | `README.md` v2.0 |
| Crear `MANUAL-USUARIO.md` (guía básica de uso) | 3 hr | Manual de usuario |
| Actualizar `package.json` si se agregaron dependencias | 30 min | `package.json` |
| Actualizar `TESTS.md` con resultados post-mantenimiento | 1 hr | `TESTS.md` v3.0 |
| Crear `docs/REQUISITOS.md` (requisitos del sistema) | 1 hr | Documento de requisitos |

---

## Punto 8: Parámetros o Características de métricas (Mantenibilidad)

**Estado:** [OK] Completo (docs/METRICAS.md)

**Responsable:** JESÚS MARENTES

Se definen las siguientes métricas para evaluar la mantenibilidad del código:

| Métrica | Herramienta | Objetivo | Estado Inicial | Estado Post-MTO |
|---------|-------------|----------|----------------|-----------------|
| Líneas de código por módulo | `wc -l` | < 300 por archivo | `server.js`: 222, `index.html`: ~500 | A medir |
| Complejidad ciclomática | Análisis manual | Media < 5 | Evaluar en rutas POST/PUT | A medir |
| Deuda técnica (hallazgos) | `como-arreglarlo.md` | 0 críticos, 0 altos | 3 críticos, 3 altos | A medir |
| Cobertura de pruebas E2E | Mocha | 100% módulos críticos | 3/3 módulos | 3/3 módulos |
| Dependencias desactualizadas | `npm outdated` | 0 críticas | Por evaluar | A medir |
| Pruebas passing | `npm test` | 100% | 15/15 | 18/18 |

Crear archivo `docs/METRICAS.md` con:

- Definición de cada métrica
- Línea base (pre-mantenimiento)
- Seguimiento post-mantenimiento
- Meta a alcanzar

---

## Punto 9: Acta o contrato de liberación o entrega de mantenimiento de SW

**Estado:** [OK] Completo (docs/ACTA-LIBERACION.md)

**Responsable:** JESÚS MARENTES

Crear `docs/ACTA-LIBERACION.md` con:

```markdown
# ACTA DE LIBERACIÓN  -  Mantenimiento Refaccionaria Gallegos

**Versión del sistema:** v2.0.0
**Fecha de liberación:** DD/MM/2026

## Alcance del mantenimiento
[Descripción de las correcciones aplicadas por fase]

## Hallazgos resueltos
| PET | Hallazgo | Severidad | Estado | Responsable |
|-----|----------|-----------|--------|-------------|
| PET-001 | H-01 | Crítico | Resuelto | ELIAS CARDONA |
| ... | ... | ... | ... | ... |

## Resultados de pruebas
- Total de pruebas: 18
- Pruebas passing: 18/18
- Fecha de última ejecución: DD/MM/2026

## Datos de prueba
- Usuario admin: cesafrapu@gmail.com
- BD: refaccionaria_gallegos
- Seed: npm run seed

## Firmas
| Nombre | Rol | Firma |
|--------|-----|-------|
| JESÚS EMILIO MARENTES VEJAR | QA / Líder de Pruebas | |
| ELIAS EDUARDO CARDONA RODRÍGUEZ | Desarrollador Backend | |
| JENNIFER ESPARZA CASTAÑEDA | Desarrolladora BD | |
| GUILLERMO NAVARRATE VALDIVIA | Desarrollador Backend | |
| FABIÁN HERRERA RODRÍGUEZ | Desarrollador Full-stack | |
```

---

## Punto 10: Revisión o Evaluación de SW con correcciones aplicadas

**Estado:** [OK] Completo (docs/REVISION-FINAL.md)

**Responsable:** JESÚS MARENTES

Crear `docs/REVISION-FINAL.md` con:

| Aspecto | Resultado |
|---------|-----------|
| Seguridad (H-01, H-02, H-03, H-06) | [Aprobado/Rechazado] |
| Funcionalidad (H-04, H-05) | [Aprobado/Rechazado] |
| Base de datos (H-07) | [Aprobado/Rechazado] |
| Frontend/UX (H-08, H-09) | [Aprobado/Rechazado] |
| Validaciones (H-10) | [Aprobado/Rechazado] |
| Robustez (H-11) | [Aprobado/Rechazado] |
| Pruebas (H-12) | [Aprobado/Rechazado] |
| **Veredicto general** | [Aprobado / Rechazado] |

Checklist final:

- [ ] Todos los PET en estado "Completado"
- [ ] `npm test` pasa al 100%
- [ ] No hay contraseñas en texto plano
- [ ] No hay admin hardcodeado
- [ ] Las rutas admin requieren autenticación
- [ ] El stock se descuenta correctamente
- [ ] Los campos de formularios tienen validación
- [ ] La documentación está actualizada
- [ ] El acta de liberación está firmada

---

## Cronograma General

| Día | Fase | Puntos cubiertos |
|-----|------|-------------------|
| Día 1 | 1. Pruebas iniciales + Registro de peticiones | 1, 2, 3 |
| Día 2-3 | 2. Ejecución Fase 1 (Seguridad) | 5 |
| Día 4 | 3. Verificación Fase 1 + Ejecución Fase 2 | 5, 6 |
| Día 5 | 4. Verificación Fase 2 + Ejecución Fase 3 | 5, 6 |
| Día 6 | 5. Verificación Fase 3 + Ejecución Fase 4 | 5, 6 |
| Día 7 | 6. Pruebas finales + Métricas | 6, 8 |
| Día 8 | 7. Documentación + Acta + Revisión final | 7, 9, 10 |

---

## Archivos a crear (resumen)

| Archivo | Propósito |
|---------|-----------|
| `docs/peticiones/PET-001.md` a `PET-012.md` | Registro de peticiones (Punto 3) |
| `docs/verificaciones/VER-001.md` a `VER-012.md` | Verificaciones post-corrección (Punto 6) |
| `docs/METRICAS.md` | Métricas de mantenibilidad (Punto 8) |
| `docs/ACTA-LIBERACION.md` | Acta de liberación (Punto 9) |
| `docs/REVISION-FINAL.md` | Revisión final (Punto 10) |
| `MANUAL-USUARIO.md` | Manual de usuario (Punto 7) |
| `docs/REQUISITOS.md` | Requisitos del sistema (Punto 7) |
| `tests/pages/ClientPage.js` | Page Object para flujo cliente (PET-012) |
