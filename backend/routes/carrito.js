const express = require('express');
const { authRequired } = require('../middleware/auth');
const { PRODUCTOS_DEMO } = require('../config/productosDemo');

// Simular la lista de productos compartida (normalmente viene de un módulo global en este setup simple)
// Para el carrito solo necesitamos validar IDs. 
// Vamos a importar los productos del archivo demo por ahora para no complicarlo.
let productos = [...PRODUCTOS_DEMO];

const router = express.Router();
const CARRITOS = {};
let nextLineaId = 1;

/** Agregar al carrito */
router.post('/', authRequired, (req, res) => {
  const productoId = Number(req.body.producto_id);
  const cantidad = Math.max(1, Number(req.body.cantidad) || 1);
  if (!productoId) {
    return res.status(400).json({ ok: false, mensaje: 'producto_id inválido' });
  }

  const prod = productos.find(p => p.id === productoId);
  if (!prod) {
    return res.status(404).json({ ok: false, mensaje: 'Producto no encontrado' });
  }

  if (prod.stock < cantidad) {
    return res.status(400).json({ ok: false, mensaje: 'Stock insuficiente' });
  }

  const usuarioId = req.user.id;
  if (!CARRITOS[usuarioId]) CARRITOS[usuarioId] = [];

  const carrito = CARRITOS[usuarioId];
  const lineaExistente = carrito.find(linea => linea.producto_id === productoId);

  if (lineaExistente) {
    const nueva = lineaExistente.cantidad + cantidad;
    if (nueva > prod.stock) {
      return res.status(400).json({ ok: false, mensaje: 'No hay stock suficiente para esa cantidad' });
    }
    lineaExistente.cantidad = nueva;
  } else {
    carrito.push({ id: nextLineaId++, producto_id: productoId, cantidad });
  }

  return res.json({ ok: true, mensaje: 'Producto agregado al carrito' });
});

router.post('/agregar', authRequired, (req, res) => router.handle(req, res)); 

/** Obtener carrito */
router.get('/', authRequired, (req, res) => {
  const usuarioId = req.user.id;
  const carrito = CARRITOS[usuarioId] || [];
  
  if (carrito.length === 0) {
    return res.json({ ok: true, items: [], total: 0 });
  }
  
  let total = 0;
  const items = [];
  
  for (const linea of carrito) {
    const p = productos.find(x => x.id === linea.producto_id);
    if (p) {
      const sub = p.precio * linea.cantidad;
      total += sub;
      items.push({
        linea_id: linea.id,
        producto_id: p.id,
        nombre: p.nombre,
        cantidad: linea.cantidad,
        precio_unitario: p.precio,
        subtotal: sub,
        imagen: p.imagen,
        stock: p.stock
      });
    }
  }
  
  return res.json({ ok: true, items, total: Math.round(total * 100) / 100 });
});

/** Eliminar ítem */
router.delete('/:id', authRequired, (req, res) => {
  const lineaId = Number(req.params.id);
  const usuarioId = req.user.id;
  const carrito = CARRITOS[usuarioId];
  
  if (!carrito) return res.status(404).json({ ok: false, mensaje: 'Carrito vacío' });
  
  const idx = carrito.findIndex(linea => linea.id === lineaId);
  if (idx === -1) return res.status(404).json({ ok: false, mensaje: 'Ítem no encontrado' });
  
  carrito.splice(idx, 1);
  return res.json({ ok: true, mensaje: 'Producto quitado del carrito' });
});

router.get_CARRITO_USER = (usuarioId) => CARRITOS[usuarioId] || [];
router.clear_CARRITO_USER = (usuarioId) => { CARRITOS[usuarioId] = []; };

module.exports = router;
