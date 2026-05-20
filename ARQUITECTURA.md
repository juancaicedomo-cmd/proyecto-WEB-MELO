# Arquitectura del sistema — ShopEasy

Este documento describe la arquitectura lógica, el flujo y el modelo de datos de **ShopEasy**, la tienda de comida en línea.

## Visión general

- **Cliente (navegador)**: páginas estáticas HTML/CSS/JS (Bootstrap 5) que consumen la API REST.
- **Servidor**: Node.js + Express expone `/api/usuarios`, `/api/productos`, `/api/carrito` y `/api/pedidos`, y sirve el frontend desde `frontend/`.
- **Base de datos**: SQLite (`database/shopeasy.db`), inicializada automáticamente al arrancar la aplicación utilizando el script de creación `database/schema.sql`.

## Flujo principal

1. El usuario puede registrarse (`POST /api/usuarios/register`) o iniciar sesión (`POST /api/usuarios/login`) y recibe un JWT.
2. El catálogo de comida se obtiene desde `GET /api/productos`. El administrador puede gestionarlo (crear, editar, eliminar) a través de la interfaz de administración (`/admin.html`).
3. Con sesión activa, el carrito se gestiona mediante la base de datos en la tabla `carrito`.
4. Al confirmar la compra, se realiza una transacción SQL que valida el stock, crea el pedido en `pedidos`, añade los ítems a `pedido_items` y limpia el carrito de forma atómica.
5. El cliente revisa su historial de pedidos en `dashboard.html` (`GET /api/pedidos`).

## Roles

| Rol      | Descripción breve                                      |
|---------|------------------------------------------------------------|
| cliente | Catálogo, carrito, pedidos propios                         |
| admin   | Además del cliente, gestión de productos en admin          |

## Modelo de datos (Base de datos SQLite)

El esquema de base de datos se describe detalladamente en `database/schema.sql`. Las relaciones principales son:
- **usuarios**: Registro de clientes y administradores con contraseñas encriptadas.
- **productos**: Menú de comida (precio, stock, categoría, url de imagen).
- **carrito**: Relación temporal entre usuarios y productos seleccionados con su cantidad.
- **pedidos**: Cabecera de compra con totalizador, estado y fecha.
- **pedido_items**: Detalle de productos comprados en cada pedido con precio de compra histórico.
