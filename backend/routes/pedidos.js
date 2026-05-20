const express = require('express');
const { authRequired } = require('../middleware/auth');
const { conectarDB } = require('../config/db');

const router = express.Router();

/** Crear pedido (Checkout) */
router.post('/', authRequired, async (req, res) => {
  const usuarioId = req.user.id;

  try {
    const db = await conectarDB();
    
    const items = await db.all(
      `SELECT c.producto_id, c.cantidad, p.nombre, p.precio, p.stock 
       FROM carrito c
       JOIN productos p ON c.producto_id = p.id
       WHERE c.usuario_id = ?`,
      [usuarioId]
    );

    if (!items || items.length === 0) {
      return res.status(400).json({ ok: false, mensaje: 'El carrito está vacío' });
    }

    let total = 0;
    
    // Validar stock de todos los productos primero
    for (const item of items) {
      if (item.cantidad > item.stock) {
        return res.status(400).json({ ok: false, mensaje: `Stock insuficiente para ${item.nombre}` });
      }
      total += item.precio * item.cantidad;
    }

    // Iniciar transacción
    await db.run('BEGIN TRANSACTION');

    try {
      const fechaActual = new Date().toISOString();
      const resPedido = await db.run(
        'INSERT INTO pedidos (usuario_id, total, estado, fecha) VALUES (?, ?, ?, ?)',
        [usuarioId, total, 'completado', fechaActual]
      );
      const pedidoId = resPedido.lastID;

      for (const item of items) {
        await db.run(
          'UPDATE productos SET stock = stock - ? WHERE id = ?',
          [item.cantidad, item.producto_id]
        );

        await db.run(
          'INSERT INTO pedido_items (pedido_id, producto_id, cantidad, precio_unitario) VALUES (?, ?, ?, ?)',
          [pedidoId, item.producto_id, item.cantidad, item.precio]
        );
      }

      await db.run('DELETE FROM carrito WHERE usuario_id = ?', [usuarioId]);

      await db.run('COMMIT');

      return res.status(201).json({
        ok: true,
        mensaje: 'Pedido realizado correctamente',
        pedidoId: pedidoId
      });
    } catch (txError) {
      await db.run('ROLLBACK');
      throw txError;
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ ok: false, mensaje: 'Error al procesar el pedido' });
  }
});

/** Listar pedidos */
router.get('/', authRequired, async (req, res) => {
  const usuarioId = req.user.id;
  const rol = req.user.rol;

  try {
    const db = await conectarDB();
    
    let pedidos;
    if (rol === 'admin') {
      pedidos = await db.all('SELECT * FROM pedidos ORDER BY fecha DESC');
    } else {
      pedidos = await db.all('SELECT * FROM pedidos WHERE usuario_id = ? ORDER BY fecha DESC', [usuarioId]);
    }

    for (const pedido of pedidos) {
      const items = await db.all(
        `SELECT pi.cantidad, pi.precio_unitario, p.nombre, p.imagen 
         FROM pedido_items pi
         JOIN productos p ON pi.producto_id = p.id
         WHERE pi.pedido_id = ?`,
        [pedido.id]
      );
      pedido.items = items;
    }

    return res.json({ ok: true, pedidos });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ ok: false, mensaje: 'Error al obtener los pedidos' });
  }
});

module.exports = router;
