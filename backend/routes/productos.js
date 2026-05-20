const express = require('express');
const { authRequired, adminOnly } = require('../middleware/auth');
const { conectarDB } = require('../config/db');

const router = express.Router();

/** Catálogo público */
router.get('/', async (req, res) => {
  try {
    const db = await conectarDB();
    const productos = await db.all('SELECT * FROM productos');
    return res.json({ ok: true, productos });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ ok: false, mensaje: 'Error al obtener los productos' });
  }
});

/** Crear producto (admin) */
router.post('/', authRequired, adminOnly, async (req, res) => {
  const { nombre, descripcion, precio, stock, categoria, imagen } = req.body;
  if (!nombre || precio === undefined) {
    return res.status(400).json({ ok: false, mensaje: 'Nombre y precio obligatorios' });
  }
  
  try {
    const db = await conectarDB();
    const result = await db.run(
      'INSERT INTO productos (nombre, descripcion, precio, stock, categoria, imagen) VALUES (?, ?, ?, ?, ?, ?)',
      [
        nombre.trim(),
        descripcion || '',
        Number(precio),
        Number(stock) || 0,
        categoria || 'General',
        imagen || null
      ]
    );
    return res.status(201).json({ ok: true, mensaje: 'Producto creado', id: result.lastID });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ ok: false, mensaje: 'Error al crear el producto' });
  }
});

/** Editar producto (admin) */
router.put('/:id', authRequired, adminOnly, async (req, res) => {
  const id = parseInt(req.params.id);
  const { nombre, descripcion, precio, stock, categoria, imagen } = req.body;
  
  try {
    const db = await conectarDB();
    const prod = await db.get('SELECT * FROM productos WHERE id = ?', [id]);
    if (!prod) {
      return res.status(404).json({ ok: false, mensaje: 'Producto no encontrado' });
    }
    
    await db.run(
      `UPDATE productos SET 
        nombre = ?, 
        descripcion = ?, 
        precio = ?, 
        stock = ?, 
        categoria = ?, 
        imagen = ? 
      WHERE id = ?`,
      [
        nombre !== undefined ? nombre.trim() : prod.nombre,
        descripcion !== undefined ? descripcion : prod.descripcion,
        precio !== undefined ? Number(precio) : prod.precio,
        stock !== undefined ? Number(stock) : prod.stock,
        categoria !== undefined ? categoria : prod.categoria,
        imagen !== undefined ? imagen : prod.imagen,
        id
      ]
    );
    return res.json({ ok: true, mensaje: 'Producto actualizado' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ ok: false, mensaje: 'Error al actualizar el producto' });
  }
});

/** Eliminar producto (admin) */
router.delete('/:id', authRequired, adminOnly, async (req, res) => {
  const id = parseInt(req.params.id);
  
  try {
    const db = await conectarDB();
    const prod = await db.get('SELECT * FROM productos WHERE id = ?', [id]);
    if (!prod) {
      return res.status(404).json({ ok: false, mensaje: 'Producto no encontrado' });
    }
    
    await db.run('DELETE FROM productos WHERE id = ?', [id]);
    return res.json({ ok: true, mensaje: 'Producto eliminado' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ ok: false, mensaje: 'Error al eliminar el producto' });
  }
});

module.exports = router;
