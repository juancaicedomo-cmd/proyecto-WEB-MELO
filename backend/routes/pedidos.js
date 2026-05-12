const express = require('express');
const { authRequired } = require('../middleware/auth');
const carritoRouter = require('./carrito');
const { PRODUCTOS_DEMO } = require('../config/productosDemo');

// Lista en memoria para simulación sin base de datos
let PEDIDOS = [];
let nextPedidoId = 1;
let productos = [...PRODUCTOS_DEMO]; // Simulación del catálogo global

const router = express.Router();

/** Crear pedido (Checkout) */
router.post('/', authRequired, (req, res) => {
  const usuarioId = req.user.id;
  const carrito = carritoRouter.get_CARRITO_USER(usuarioId);
  
  if (!carrito || carrito.length === 0) {
    return res.status(400).json({ ok: false, mensaje: 'El carrito está vacío' });
  }

  let total = 0;
  const itemsParaInsertar = [];

  // Validar stock y calcular total
  for (const linea of carrito) {
    const prod = productos.find(p => p.id === linea.producto_id);
    if (!prod) {
      return res.status(400).json({ ok: false, mensaje: `El producto ID ${linea.producto_id} no existe` });
    }
    if (linea.cantidad > prod.stock) {
      return res.status(400).json({ ok: false, mensaje: `Stock insuficiente para ${prod.nombre}` });
    }

    const subtotal = prod.precio * linea.cantidad;
    total += subtotal;

    itemsParaInsertar.push({
      producto_id: prod.id,
      cantidad: linea.cantidad,
      precio_unitario: prod.precio,
      nombre: prod.nombre
    });
  }

  // Descontar stock
  for (const item of itemsParaInsertar) {
    const prod = productos.find(p => p.id === item.producto_id);
    prod.stock -= item.cantidad;
  }

  // Crear pedido
  const nuevoPedido = {
    id: nextPedidoId++,
    usuario_id: usuarioId,
    total: total,
    estado: 'completado',
    fecha: new Date().toISOString(),
    items: itemsParaInsertar
  };

  PEDIDOS.push(nuevoPedido);
  carritoRouter.clear_CARRITO_USER(usuarioId);

  return res.status(201).json({
    ok: true,
    mensaje: 'Pedido realizado correctamente',
    pedidoId: nuevoPedido.id
  });
});

/** Listar pedidos */
router.get('/', authRequired, (req, res) => {
  let filtrados = PEDIDOS;
  if (req.user.rol !== 'admin') {
    filtrados = filtrados.filter(p => p.usuario_id === req.user.id);
  }
  
  // Ordenar por fecha desc (como SQL)
  filtrados.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
  
  return res.json({ ok: true, pedidos: filtrados });
});

module.exports = router;
