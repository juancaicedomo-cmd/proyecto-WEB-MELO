# Arquitectura del sistema — ShopEasy

Este documento describe la arquitectura lógica, el flujo y el modelo de datos de **ShopEasy**, la tienda de comida en línea.

## Visión general

- **Cliente (navegador)**: páginas estáticas HTML/CSS/JS (Bootstrap 5) que consumen la API REST.
- **Servidor**: Node.js + Express expone `/api/usuarios`, `/api/productos`, `/api/carrito` y `/api/pedidos`, y sirve el frontend desde `frontend/`.
- ** datos**: por defecto en memoria (sin MySQL obligatorio). Opcionalmente se puede usar MySQL según `database/schema.sql` y scripts de seed.

## Flujo principal

1. El usuario puede registrarse (`POST /api/usuarios/register`) o iniciar sesión (`POST /api/usuarios/login`) y recibe un JWT.
2. El catálogo de comida se obtiene desde `GET /api/productos` (catálogo base en `productosDemo.js`; el admin puede ajustarlo vía API y panel `/admin.html`).
3. Con sesión activa se actualiza el carrito (`GET/POST/DELETE .../api/carrito`) y al confirmar se crea un pedido (`POST /api/pedidos`).
4. El cliente revisa historial en `dashboard.html` (`GET /api/pedidos`).

## Roles

| Rol      | Descripción breve                                      |
|---------|------------------------------------------------------------|
| cliente | Catálogo, carrito, pedidos propios                         |
| admin   | Además del cliente, gestión de productos en admin          |

## Modelo en memoria (resumen conceptual)

| Entidad / recurso | Uso típico |
|-------------------|------------|
| Usuario           | Credenciales, rol, JWT                                      |
| Producto          | Platillo del menú con precio, categoría y stock conceptual |
| Ítems del carrito | Por usuario autenticado                                     |
| Pedido            | Fecha, total, ítems, asociado al usuario                     |
