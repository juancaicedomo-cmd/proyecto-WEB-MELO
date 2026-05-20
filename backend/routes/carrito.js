const express = require('express');
const { authRequired } = require('../middleware/auth');
const { conectarDB } = require('../config/db');

const router = express.Router();

/** Agregar al carrito */
router.post('/', authRequired, async (req, res) => {
  const productoId = Number(req.body.producto_id);
  const cantidad = Math.max(1, Number(req.body.cantidad) || 1);
  if (!productoId) {
    return res.status(400).json({ ok: false, mensaje: 'producto_id inválido' });
  }

  try {
    const db = await conectarDB();
    const prod = await db.get('SELECT * FROM productos WHERE id = ?', [productoId]);
    if (!prod) {
      return res.status(404).json({ ok: false, mensaje: 'Producto no encontrado' });
    }

    if (prod.stock < cantidad) {
      return res.status(400).json({ ok: false, mensaje: 'Stock insuficiente' });
    }

    const usuarioId = req.user.id;
    const existente = await db.get('SELECT * FROM carrito WHERE usuario_id = ? AND producto_id = ?', [usuarioId, productoId]);

    if (existente) {
      const nuevaCantidad = existente.cantidad + cantidad;
      if (nuevaCantidad > prod.stock) {
        return res.status(400).json({ ok: false, mensaje: 'No hay stock suficiente para esa cantidad' });
      }
      await db.run('UPDATE carrito SET cantidad = ? WHERE id = ?', [nuevaCantidad, existente.id]);
    } else {
      await db.run('INSERT INTO carrito (usuario_id, producto_id, cantidad) VALUES (?, ?, ?)', [usuarioId, productoId, cantidad]);
    }

    return res.json({ ok: true, mensaje: 'Producto agregado al carrito' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ ok: false, mensaje: 'Error al agregar al carrito' });
  }
});

/** Obtener carrito */
router.get('/', authRequired, async (req, res) => {
  const usuarioId = req.user.id;

  try {
    const db = await conectarDB();
    const items = await db.all(
      `SELECT c.id as linea_id, c.producto_id, c.cantidad, p.nombre, p.precio as precio_unitario, p.imagen, p.stock 
       FROM carrito c 
       JOIN productos p ON c.producto_id = p.id 
       WHERE c.usuario_id = ?`,
      [usuarioId]
    );

    let total = 0;
    const itemsProcesados = items.map(item => {
      const subtotal = item.precio_unitario * item.cantidad;
      total += subtotal;
      return {
        linea_id: item.linea_id,
        producto_id: item.producto_id,
        nombre: item.nombre,
        cantidad: item.cantidad,
        precio_unitario: item.precio_unitario,
        subtotal: Math.round(subtotal * 100) / 100,
        imagen: item.imagen,
        stock: item.stock
      };
    });

    return res.json({ ok: true, items: itemsProcesados, total: Math.round(total * 100) / 100 });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ ok: false, mensaje: 'Error al obtener el carrito' });
  }
});

/** Eliminar ítem */
router.delete('/:id', authRequired, async (req, res) => {
  const lineaId = Number(req.params.id);
  const usuarioId = req.user.id;

  try {
    const db = await conectarDB();
    const item = await db.get('SELECT * FROM carrito WHERE id = ? AND usuario_id = ?', [lineaId, usuarioId]);
    if (!item) {
      return res.status(404).json({ ok: false, mensaje: 'Ítem no encontrado' });
    }

    await db.run('DELETE FROM carrito WHERE id = ?', [lineaId]);
    return res.json({ ok: true, mensaje: 'Producto quitado del carrito' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ ok: false, mensaje: 'Error al quitar el producto' });
  }
});

module.exports = router;
