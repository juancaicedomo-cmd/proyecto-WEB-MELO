/**
 * Servidor Express: API REST + archivos estáticos del frontend.
 */
require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');

const usuariosRouter = require('./routes/usuarios');
const productosRouter = require('./routes/productos');
const carritoRouter = require('./routes/carrito');
const pedidosRouter = require('./routes/pedidos');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API REST
app.use('/api/usuarios', usuariosRouter);
app.use('/api/productos', productosRouter);
app.use('/api/carrito', carritoRouter);
app.use('/api/pedidos', pedidosRouter);

// Frontend estático (HTML, CSS, JS)
const frontendPath = path.join(__dirname, '..', 'frontend');
app.use(express.static(frontendPath));

const server = app.listen(PORT, () => {
  const url = `http://localhost:${PORT}`;
  console.log('\n✓ Servidor ShopEasy activo.');
  console.log(`  → Abre en el navegador: ${url}\n`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(
      `\nEl puerto ${PORT} ya está en uso (otra ventana tiene el servidor).\n\n` +
        `Opciones:\n` +
        `  • Cierra el otro proceso o esa terminal donde corre Node.\n` +
        `  • O usa otro Puerto (ej. en CMD: set PORT=3001)\n` +
        `                          (ej. PowerShell: $env:PORT=3001)\n` +
        `    luego: npm run dev\n`
    );
  } else {
    console.error(err);
  }
  process.exit(1);
});
