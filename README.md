# ShopEasy — Tienda de Comida Online

ShopEasy es una aplicación web de comercio electrónico para la venta de comida. Permite a los usuarios explorar un catálogo de platillos, agregar productos al carrito y realizar pedidos de manera sencilla. Incluye un panel de administración para gestionar el inventario.

Este proyecto utiliza una arquitectura **cliente-servidor** con una **API REST** en Node.js (Express), autenticación segura con **JWT + bcrypt**, y almacenamiento de datos mediante **SQLite**, ofreciendo una base de datos real, relacional y persistente sin necesidad de configuraciones externas.

##  Funcionalidades Principales

1. **Registro de Usuarios**: Crea una cuenta con nombre, correo y contraseña encriptada con bcrypt.
2. **Inicio de Sesión**: Autenticación segura mediante **JWT (JSON Web Tokens)**.
3. **Catálogo de Comida**: 14 platillos organizados en 7 categorías (Pizzas, Hamburguesas, Ensaladas, Pastas, Sushi, Postres, Bebidas).
4. **Menú con Filtros**: Filtra por categoría o busca cualquier platillo en tiempo real.
5. **Carrito de Compras**: Agrega, elimina productos y visualiza el total antes de confirmar (los datos persisten en la base de datos).
6. **Gestión de Pedidos**: Al confirmar la compra, el pedido queda registrado de forma atómica usando transacciones SQL.
7. **Historial de Pedidos**: Cada usuario puede ver sus pedidos anteriores en "Mis Pedidos".
8. **Panel de Administración**: El administrador puede crear, editar y eliminar productos del catálogo.

## Tecnologías Utilizadas

| Capa | Tecnología |
|---|---|
| Frontend | HTML5, CSS3, JavaScript, Bootstrap 5 |
| Backend | Node.js, Express.js |
| Autenticación | JSON Web Tokens (JWT), bcrypt |
| Estilos | Google Fonts (Poppins), Bootstrap Icons |
| Almacenamiento | SQLite (Base de datos relacional integrada) |

##  Estructura del Proyecto

```
melo/
├── database/
│   └── schema.sql          ← Diseño de tablas (usuarios, productos, pedidos, carrito)
├── backend/
│   ├── server.js           ← Servidor principal (Express)
│   ├── .env                ← Variables de entorno
│   ├── config/
│   │   ├── db.js           ← Conexión e inicialización de SQLite
│   │   └── productosDemo.js← Catálogo base de comida para carga inicial
│   ├── middleware/
│   │   └── auth.js         ← Verificación de tokens JWT
│   └── routes/
│       ├── usuarios.js     ← Registro, login y listado
│       ├── productos.js    ← CRUD de productos en base de datos
│       ├── carrito.js      ← Gestión persistente del carrito
│       └── pedidos.js      ← Transacciones de compra e historial
└── frontend/
    ├── index.html          ← Página principal
    ├── menu.html           ← Menú completo con filtros
    ├── carrito.html        ← Carrito de compras
    ├── login.html          ← Inicio de sesión
    ├── register.html       ← Registro de usuario
    ├── dashboard.html      ← Historial de pedidos
    ├── admin.html          ← Panel de administración
    ├── css/
    │   └── store.css       ← Estilos personalizados
    └── js/
        ├── auth.js         ← Manejo de tokens en el navegador
        ├── config.js       ← URL base de la API
        ├── store-nav.js    ← Barra de navegación dinámica
        ├── store-utils.js  ← Utilidades (formateo de precios)
        └── ui.js           ← Alertas y fetch helpers
```

##  Cómo Ejecutar el Proyecto

### Requisitos
- [Node.js](https://nodejs.org/) versión 18 o superior

### Pasos

1. Abre la terminal en Visual Studio Code con **Ctrl + `**

2. Navega a la carpeta del backend:
   ```bash
   cd "c:\Users\Lenovo\Downloads\melo (2)\melo\backend"
   ```

3. Instala las dependencias (solo la primera vez):
   ```bash
   npm install
   ```

4. Inicia el servidor:
   ```bash
   node server.js
   ```
   *Nota: Al arrancar por primera vez, el servidor creará automáticamente el archivo de base de datos `database/shopeasy.db` e insertará los productos iniciales y el usuario administrador.*

5. Abre tu navegador en:
   ```
   http://localhost:3000
   ```

Para detener el servidor presiona **Ctrl + C** en la terminal.

##  Roles de Usuario

| Rol | Acceso |
|---|---|
| **cliente** | Ver menú, agregar al carrito, hacer pedidos, ver historial |
| **admin** | Todo lo anterior + gestionar productos en `/admin.html` (Email: `admin@shopeasy.com` / Clave: `Admin123!`) |

##  Notas

- El sistema utiliza SQLite, por lo que **no es necesario** instalar XAMPP, phpMyAdmin ni MySQL en el equipo. La base de datos es auto-contenida en un solo archivo.
- Los datos se guardan de forma permanente en el archivo `database/shopeasy.db`, permitiendo probar el flujo completo de compras, creación de usuarios y panel administrativo sin pérdida de información al reiniciar el servidor.
