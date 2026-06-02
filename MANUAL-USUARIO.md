# Manual de Usuario  -  Refaccionaria Gallegos

Guía básica para usar el sistema web de Refaccionaria Gallegos.

---

## 1. Acceso al Sistema

1. Abrir navegador en `http://localhost:3000`
2. La página principal muestra el catálogo de productos y botones de acceso

### 1.1 Crear Cuenta (Cliente)

1. Click **"Crear Cuenta"** en la barra superior
2. Llenar: Nombre, Correo y Contraseña (mín. 6 caracteres)
3. Click **"REGISTRARME"**
4. Se abrirá el modal de inicio de sesión automáticamente

### 1.2 Iniciar Sesión

1. Click **"Iniciar Sesión"**
2. Ingresar correo y contraseña
3. Click **"INGRESAR"**

### 1.3 Cerrar Sesión

Click en el icono de salida (junto al nombre de usuario o "ADMINISTRADOR").

---

## 2. Roles de Usuario

### 2.1 Cliente

- Explorar catálogo de productos
- Buscar productos por nombre
- Agregar productos al carrito
- Realizar compras (pago simulado con tarjeta)
- Ver historial de pedidos

### 2.2 Administrador

- Panel de control con estadísticas (ventas totales, pedidos, alertas de stock)
- CRUD de productos (crear, editar, eliminar)
- Gestión de pedidos (cambiar estado: registrado -> enviado -> entregado)
- Visualización de tickets de compra

---

## 3. Catálogo de Productos

- Los productos se muestran en tarjetas con imagen, nombre y precio
- Usar el campo de búsqueda para filtrar por nombre
- Los productos sin stock muestran botón "AGOTADO"

## 4. Carrito de Compras

1. Como cliente, click **"AGREGAR"** en un producto
2. El contador del carrito se actualiza
3. Click en el botón del carrito (junto a "Pedidos") para ver el contenido
4. Desde el carrito se puede eliminar productos individualmente
5. Click **"PAGAR AHORA"** para simular el pago
6. Se genera un ticket con folio, productos y total

## 5. Historial de Pedidos

1. Como cliente, click **"Pedidos"** en la barra superior
2. Se muestran todos los pedidos realizados
3. Click **"Ver Ticket"** para ver el detalle de cada pedido

## 6. Panel de Administración

Al iniciar sesión como admin, se muestra automáticamente el dashboard:

### 6.1 Estadísticas
- **Ventas Totales:** Suma de todos los pedidos
- **Pedidos Hoy:** Cantidad de pedidos del día
- **Alertas Stock:** Productos con stock ≤ 5

### 6.2 Inventario
- Tabla con todos los productos
- Botones para editar (lápiz) y eliminar (basura)
- **Crear producto:** Click "Nuevo Producto", llenar formulario, guardar
- **Editar producto:** Click en icono de lápiz, modificar campos, actualizar

### 6.3 Pedidos
- Tabla con pedidos recientes
- Cambiar estado del pedido mediante selector desplegable
- Ver ticket de cada pedido

---

## 7. Consejos Útiles

- Ejecutar `npm run seed` antes de la primera ejecución para poblar la BD
- El admin predefinido es: `cesafrapu@gmail.com` / `12345`
- Las imágenes de productos usan placeholders automáticos por categoría
- Ante cualquier error de conexión, verificar que MongoDB y el servidor estén corriendo
