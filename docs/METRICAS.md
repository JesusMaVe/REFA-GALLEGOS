# Métricas de Mantenibilidad  -  Refaccionaria Gallegos

## 1. Resumen

Documento de métricas pre y post mantenimiento para evaluar la calidad y mantenibilidad del sistema.

**Fecha:** 02/06/2026
**Responsable:** JESÚS EMILIO MARENTES VEJAR

---

## 2. Definición de Métricas

| # | Métrica | Definición | Herramienta |
|---|---------|------------|-------------|
| M1 | Líneas de código por módulo | Cantidad de líneas físicas por archivo fuente | `wc -l` |
| M2 | Deuda técnica (hallazgos) | Cantidad de hallazgos por severidad | Análisis manual desde `como-arreglarlo.md` |
| M3 | Cobertura de pruebas E2E | Módulos funcionales cubiertos por pruebas E2E | Mocha + revisión manual |
| M4 | Pruebas passing | Porcentaje de pruebas que pasan exitosamente | `npm test` |
| M5 | Tiempo de ejecución de pruebas | Duración total de la suite E2E | Mocha (spec reporter) |
| M6 | Flakiness | Proporción de pruebas no-determinísticas | Observación en ejecuciones repetidas |
| M7 | Complejidad ciclomática | Rutas/endpoints con lógica condicional compleja | Análisis manual |

---

## 3. Línea Base (Pre-Mantenimiento)

| Métrica | Valor | Detalle |
|---------|-------|---------|
| M1  -  server.js | 222 líneas | Sin bcrypt, JWT, ni middleware de admin |
| M1  -  index.html | ~500 líneas | Sin validaciones, sin try/catch, imágenes locales |
| M1  -  seed.js | 79 líneas | Sin creación de admin |
| M1  -  tests/* | 9 archivos | Sin ClientPage.js |
| M2  -  Hallazgos críticos | 3 (H-01, H-02, H-03) | Contraseñas texto plano, admin hardcodeado, rutas sin protección |
| M2  -  Hallazgos altos | 3 (H-04, H-05, H-06) | Stock usa nombre, descuento fijo 1, sin JWT |
| M2  -  Hallazgos medios | 4 (H-07, H-08, H-09, H-10) | Seed sin admin, imágenes locales, sin validaciones |
| M2  -  Hallazgos bajos | 2 (H-11, H-12) | Sin try/catch, sin pruebas de flujo cliente |
| M3  -  Cobertura módulos | 3/3 (auth, productos, pedidos admin) | Falta flujo cliente |
| M4  -  Pruebas passing | 15/15 (100%) | Suite inicial |
| M5  -  Tiempo ejecución | ~60s | Suite inicial |
| M6  -  Flakiness | 0% | Sin pruebas no-determinísticas |

---

## 4. Seguimiento Post-Mantenimiento

| Métrica | Valor | Detalle |
|---------|-------|---------|
| M1  -  server.js | 249 líneas | +27 líneas (bcrypt, JWT, requireAdmin, validación registro, stock fix) |
| M1  -  index.html | 608 líneas | +108 líneas (JWT storage, validaciones, try/catch, placeholders, carrito fix) |
| M1  -  seed.js | 109 líneas | +30 líneas (admin con bcrypt) |
| M1  -  tests/* | 11 archivos | +ClientPage.js (115 líneas), orders.test.js actualizado (162 líneas) |
| M1  -  Total | 1,810 líneas | |
| M2  -  Hallazgos críticos | 0 | [OK] Todos resueltos |
| M2  -  Hallazgos altos | 0 | [OK] Todos resueltos |
| M2  -  Hallazgos medios | 0 | [OK] Todos resueltos |
| M2  -  Hallazgos bajos | 0 | [OK] Todos resueltos |
| M3  -  Cobertura módulos | 4/4 | +Flujo cliente (O-04 a O-06) |
| M4  -  Pruebas passing | 18/18 (100%) | 5 auth + 7 productos + 6 pedidos |
| M5  -  Tiempo ejecución | ~2m | Aumento por 3 nuevas pruebas con navegación cliente |
| M6  -  Flakiness | 0% | Sin fallos intermitentes |
| M7  -  Complejidad ciclomática | Media < 5 | Rutas POST/PUT con lógica condicional manejable |

---

## 5. Metas y Resultados

| Métrica | Objetivo | Post-MTO | ¿Cumple? |
|---------|----------|----------|----------|
| Pruebas passing | 100% | 18/18 (100%) | [OK] |
| Hallazgos críticos | 0 | 0 | [OK] |
| Hallazgos altos | 0 | 0 | [OK] |
| Cobertura módulos críticos | 100% | 4/4 | [OK] |
| Flakiness | < 5% | 0% | [OK] |
| Tiempo de ejecución | < 3 min | ~2 min | [OK] |
| server.js líneas | < 300 | 249 | [OK] |
| index.html líneas | < 700 | 608 | [OK] |

---

## 6. Evolución de Métricas

```
Pruebas passing:  15/15 ──> 18/18
Hallazgos totales: 12 ──> 0
  ├─ Críticos:      3 ──> 0
  ├─ Altos:         3 ──> 0
  ├─ Medios:        4 ──> 0
  └─ Bajos:         2 ──> 0
Cobertura módulos:  3/3 ──> 4/4
LOC totales:      ~1,500 ──> 1,810
```

---

## 7. Observaciones

- El incremento de ~310 líneas totales es aceptable considerando la incorporación de bcrypt, JWT, validaciones y nuevas pruebas.
- El tiempo de ejecución aumentó de ~60s a ~2m debido a las 3 nuevas pruebas de flujo cliente que requieren registro, login, navegación del carrito, pago y verificación de historial.
- No se detectaron dependencias desactualizadas que requieran atención inmediata (`express`, `mongoose`, `cors` en versiones estables).
