# ACTA DE LIBERACIÓN  -  Mantenimiento Refaccionaria Gallegos

**Versión del sistema:** v2.0.0
**Fecha de liberación:** 02/06/2026

---

## Alcance del mantenimiento

Mantenimiento correctivo y preventivo aplicado al sistema web de Refaccionaria Gallegos, cubriendo 12 hallazgos (H-01 a H-12) organizados en 4 fases:

| Fase | Área | Hallazgos |
|------|------|-----------|
| Fase 1  -  Seguridad | Autenticación y control de acceso | H-01, H-02, H-03, H-06 |
| Fase 2  -  Funcionalidad | Lógica de negocio e infraestructura | H-04, H-05, H-07 |
| Fase 3  -  UX y Robustez | Frontend y validaciones | H-08, H-09, H-10, H-11 |
| Fase 4  -  Calidad | Pruebas E2E | H-12 |

---

## Hallazgos resueltos

| PET | Hallazgo | Severidad | Estado | Responsable |
|-----|----------|-----------|--------|-------------|
| PET-001 | H-01  -  Contraseñas en texto plano | Crítico | Resuelto | ELIAS CARDONA |
| PET-002 | H-02  -  Admin maestro hardcodeado | Crítico | Resuelto | ELIAS CARDONA |
| PET-003 | H-03  -  Rutas admin sin protección | Crítico | Resuelto | GUILLERMO NAVARRETE |
| PET-004 | H-04  -  Stock usa `nombre` en vez de `_id` | Alto | Resuelto | FABIÁN HERRERA |
| PET-005 | H-05  -  Descuento fijo en 1 (ignora cantidad) | Alto | Resuelto | FABIÁN HERRERA |
| PET-006 | H-06  -  Sin autenticación real (JWT) | Alto | Resuelto | ELIAS CARDONA |
| PET-007 | H-07  -  seed.js no crea usuario admin | Medio | Resuelto | JENNIFER ESPARZA |
| PET-008 | H-08  -  Imágenes locales no servidas | Medio | Resuelto | JENNIFER ESPARZA |
| PET-009 | H-09  -  Sin validación campos en producto | Medio | Resuelto | FABIÁN HERRERA |
| PET-010 | H-10  -  Sin validación en registro | Medio | Resuelto | GUILLERMO NAVARRETE |
| PET-011 | H-11  -  Falta try/catch en frontend | Bajo | Resuelto | FABIÁN HERRERA |
| PET-012 | H-12  -  Pruebas no cubren flujo compra | Bajo | Resuelto | JESÚS MARENTES |

---

## Resultados de pruebas

| Métrica | Resultado |
|---------|-----------|
| Total de pruebas | 18 |
| Pruebas passing | 18/18 (100%) |
| Pruebas fallidas | 0 |
| Última ejecución | 02/06/2026 |
| Tiempo de ejecución | ~2 minutos |

### Módulos probados

| Módulo | Pruebas | Resultado |
|--------|---------|-----------|
| Autenticación (auth.test.js) | 5 | [OK] 5/5 |
| Productos (products.test.js) | 7 | [OK] 7/7 |
| Pedidos admin (orders.test.js) | 3 | [OK] 3/3 |
| Flujo cliente (orders.test.js) | 3 | [OK] 3/3 |

---

## Datos de prueba

| Ítem | Valor |
|------|-------|
| Usuario admin | cesafrapu@gmail.com |
| Contraseña admin | 12345 |
| BD | refaccionaria_gallegos |
| Seed | `npm run seed` (48 productos + admin) |
| Puerto | 3000 |

---

## Correcciones principales incorporadas

1. **bcrypt** para hash de contraseñas en registro y login
2. **JWT** para autenticación de sesión con tokens
3. **Middleware `requireAdmin`** para proteger rutas `/api/admin/*`
4. **Descuento de stock** corregido: usa `_id` del producto y respeta la cantidad
5. **seed.js** crea usuario admin con contraseña hasheada
6. **Placeholders** por categoría para imágenes faltantes
7. **Validaciones** frontend y backend en formularios de producto y registro
8. **try/catch** en todas las operaciones fetch del frontend
9. **Pruebas E2E** de flujo completo de compra (O-04, O-05, O-06)

---

## Documentación entregada

| Documento | Ubicación |
|-----------|-----------|
| Plan de pruebas | `TESTS.md` |
| Análisis de hallazgos | `como-arreglarlo.md` |
| Peticiones de mantenimiento | `docs/peticiones/PET-001.md` a `PET-012.md` |
| Verificaciones | `docs/verificaciones/VER-001.md` a `VER-012.md` |
| Plan de mantenimiento | `PLAN-MANTENIMIENTO.md` |
| Métricas | `docs/METRICAS.md` |
| Manual de usuario | `MANUAL-USUARIO.md` |
| Requisitos del sistema | `docs/REQUISITOS.md` |
| Acta de liberación | `docs/ACTA-LIBERACION.md` |
| Revisión final | `docs/REVISION-FINAL.md` |

---

## Firmas

| Nombre | Rol | Firma |
|--------|-----|-------|
| JESÚS EMILIO MARENTES VEJAR | QA / Líder de Pruebas | |
| ELIAS EDUARDO CARDONA RODRÍGUEZ | Desarrollador Backend | |
| JENNIFER ESPARZA CASTAÑEDA | Desarrolladora BD | |
| GUILLERMO NAVARRATE VALDIVIA | Desarrollador Backend | |
| FABIÁN HERRERA RODRÍGUEZ | Desarrollador Full-stack | |
