# Requisitos del Sistema  -  Refaccionaria Gallegos

## Requisitos de Software

| Componente | Especificación |
|------------|----------------|
| Node.js | v18.0.0 o superior |
| MongoDB | Servidor en `localhost:27017` |
| Google Chrome | Versión 148+ (para pruebas E2E) |
| npm | 9+ |
| Sistema Operativo | macOS / Linux / Windows |

## Requisitos de Red

| Puerto | Servicio | Propósito |
|--------|----------|-----------|
| 3000 | Express | Servidor de la aplicación |
| 27017 | MongoDB | Base de datos |

## Dependencias de Producción

| Paquete | Versión | Propósito |
|---------|---------|-----------|
| express | ^4.18.2 | Framework HTTP |
| mongoose | ^8.0.3 | ODM para MongoDB |
| cors | ^2.8.5 | Middleware CORS |
| bcrypt | ^5.x | Hash de contraseñas |
| jsonwebtoken | ^9.x | Tokens JWT |

## Dependencias de Desarrollo

| Paquete | Versión | Propósito |
|---------|---------|-----------|
| mocha | ^11.7.5 | Test runner |
| chai | ^6.2.2 | Aserciones |
| selenium-webdriver | ^4.44.0 | Automatización de navegador |

## Base de Datos

| Propiedad | Valor |
|-----------|-------|
| Nombre | `refaccionaria_gallegos` |
| Colecciones | `productos`, `usuarios`, `pedidos` |
| Población inicial | 48 productos + 1 admin via `npm run seed` |

## Variables de Entorno

| Variable | Default | Descripción |
|----------|---------|-------------|
| `PORT` | 3000 | Puerto del servidor |
| `MONGO_URI` | `mongodb://127.0.0.1:27017/refaccionaria_gallegos` | URI de MongoDB |
| `JWT_SECRET` | `refaccionaria-gallegos-secret-2026` | Secreto para firmar JWT |
| `BASE_URL` | `http://127.0.0.1:3000` | URL base (pruebas E2E) |
