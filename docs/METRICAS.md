# Metricas de Mantenibilidad - Refaccionaria Gallegos

## 1. Resumen

Documento de metricas pre y post mantenimiento para evaluar la calidad y
mantenibilidad del sistema de acuerdo con el estandar ISO/IEC 25000 (SQuaRE).

**Fecha:** 02/06/2026
**Responsable:** JESUS EMILIO MARENTES VEJAR

---

## 2. Caracteristicas de Mantenibilidad ISO/IEC 25000

### 2.1 Trazabilidad (Traceability)

Capacidad de rastrear un elemento del software hacia sus requisitos u
hallazgos de origen.

| Aspecto | Pre-mantenimiento | Post-mantenimiento |
|---------|-------------------|--------------------|
| Vinculacion hallazgo->peticion | No existia | H-0X -> PET-0X (1:1) |
| Verificacion post-correccion | No existia | PET-0X -> VER-0X |
| Trazabilidad en git | No | Commits: fix: PET-00X |
| Casos de prueba por modulo | Parcial | A-01..A-05, P-01..P-07, O-01..O-06 |

### 2.2 Analizabilidad (Analysability)

Capacidad de diagnosticar deficiencias o causas de fallo en el software.

| Aspecto | Pre-mantenimiento | Post-mantenimiento |
|---------|-------------------|--------------------|
| Manejo de errores frontend | Ninguno (sin try/catch) | Todos los fetch con try/catch |
| Mensajes de error descriptivos | No | Si (console.error + alert) |
| Screenshots en fallo E2E | No | Si |
| Logs de servidor | Parcial | Completo |

### 2.3 Modificabilidad (Modifiability)

Capacidad de implementar cambios en el software de manera eficiente.

| Aspecto | Pre-mantenimiento | Post-mantenimiento |
|---------|-------------------|--------------------|
| Centralizacion de configuracion | No (credenciales hardcodeadas) | Variables de entorno |
| Modularidad (middleware) | No | Middleware requireAdmin separado |
| Page Objects | 4 (Login, Register, Home, AdminDashboard) | 5 (+ClientPage.js) |
| Separacion de responsabilidades | Baja | Media-Alta |

### 2.4 Estabilidad (Stability)

Capacidad de evitar efectos inesperados ante modificaciones.

| Aspecto | Pre-mantenimiento | Post-mantenimiento |
|---------|-------------------|--------------------|
| Pruebas de regresion post-fase | No se ejecutaban | 4 ejecuciones documentadas |
| Flakiness | 0% | 0% |
| Estado limpio entre pruebas | No | localStorage.clear() + about:blank |
| Manejo de alertas residuales | No | afterEach con dismissAlert() |

### 2.5 Facilidad de prueba (Testability)

Capacidad de probar el software de manera efectiva.

| Aspecto | Pre-mantenimiento | Post-mantenimiento |
|---------|-------------------|--------------------|
| Total pruebas E2E | 15 | 18 |
| Modulos cubiertos | 3 | 4 |
| Page Objects | 4 | 5 |
| Comandos npm | 2 (npm test, npm run test:auth) | 4 (+test:products, +test:orders) |
| Reintentos automaticos | No | 3 reintentos en waitAndFind |
| Tiempo de ejecucion | ~60s | ~2m |

---

## 3. Diagrama de aplicacion de mantenibilidad ISO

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

---

## 4. Resumen de evolucion por caracteristica ISO

| Caracteristica | Pre-MTO | Post-MTO | Mejora |
|----------------|---------|----------|--------|
| Trazabilidad | Ninguna | 12 hallazgos -> 12 PET -> 12 VER -> 18 pruebas | Alta |
| Analizabilidad | Sin try/catch, logs, screenshots | try/catch total, logs, screenshots en fallo | Alta |
| Modificabilidad | Sin middleware, 4 PO, config hardcodeada | requireAdmin, 5 PO, variables de entorno | Media-Alta |
| Estabilidad | Sin regresion post-cambios | 4 ejecuciones post-fase, 0% flakiness | Alta |
| Facilidad de prueba | 15 pruebas, 3 modulos, 2 comandos | 18 pruebas, 4 modulos, 4 comandos | Media |

---

## 5. Metricas cuantitativas complementarias

| # | Metrica | Herramienta | Linea base | Post-MTO |
|---|---------|-------------|------------|----------|
| M1 | Lineas de codigo totales | wc -l | ~1,500 | 1,810 |
| M2 | Deuda tecnica (hallazgos) | Analisis manual | 12 | 0 |
| M3 | Pruebas passing | npm test | 15/15 (100%) | 18/18 (100%) |
| M4 | Tiempo de ejecucion | Mocha spec | ~60s | ~2m |
| M5 | Flakiness | Observacion | 0% | 0% |
| M6 | Cobertura de modulos | Revision manual | 3/3 | 4/4 |

### Detalle de lineas de codigo (M1)

| Archivo | Pre | Post | Diferencia |
|---------|-----|------|------------|
| server.js | 222 | 249 | +27 (bcrypt, JWT, middleware, validacion, stock) |
| public/index.html | ~500 | 608 | +108 (JWT storage, validaciones, try/catch, placeholders) |
| seed.js | 79 | 109 | +30 (admin con bcrypt) |
| tests/pages/ClientPage.js | - | 115 | Nuevo |
| tests/orders.test.js | - | 162 | +3 nuevos tests |
| tests/setup.js | - | 89 | Actualizado |
| **Total** | **~1,500** | **1,810** | **+310 (+20.6%)** |

### Detalle deuda tecnica (M2)

| Severidad | Pre | Post | Variacion |
|-----------|-----|------|-----------|
| Criticos | 3 (H-01, H-02, H-03) | 0 | -100% |
| Altos | 3 (H-04, H-05, H-06) | 0 | -100% |
| Medios | 4 (H-07, H-08, H-09, H-10) | 0 | -100% |
| Bajos | 2 (H-11, H-12) | 0 | -100% |
| **Total** | **12** | **0** | **-100%** |

---

## 6. Metas y resultados

| Indicador | Objetivo | Post-MTO | Cumple |
|-----------|----------|----------|--------|
| Pruebas passing | 100% | 18/18 (100%) | Si |
| Hallazgos criticos | 0 | 0 | Si |
| Hallazgos altos | 0 | 0 | Si |
| Cobertura modulos | 100% | 4/4 | Si |
| Flakiness | < 5% | 0% | Si |
| Tiempo ejecucion | < 3 min | ~2 min | Si |
| server.js LOC | < 300 | 249 | Si |
| index.html LOC | < 700 | 608 | Si |

---

## 7. Observaciones

- El incremento de ~310 lineas totales (+20.6%) es aceptable considerando la
  incorporacion de bcrypt, JWT, middleware requireAdmin, validaciones,
  placeholders y nuevas pruebas.
- El tiempo de ejecucion aumento de ~60s a ~2m debido a las 3 nuevas pruebas
  de flujo cliente (O-04, O-05, O-06) que requieren registro, login,
  navegacion del carrito, pago simulado y verificacion de historial.
- No se detectaron dependencias desactualizadas que requieran atencion
  inmediata.
- La deuda tecnica se redujo a cero, pasando de 12 hallazgos a 0.
- La cobertura de modulos funcionales aumento de 3/3 a 4/4 con la
  incorporacion del flujo cliente.
- La flakiness se mantiene en 0% gracias a la implementacion de estado
  limpio entre pruebas (localStorage.clear() + about:blank).
