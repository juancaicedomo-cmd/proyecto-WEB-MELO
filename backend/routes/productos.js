const express = require('express');
const { PRODUCTOS_DEMO } = require('../config/productosDemo');
const { authRequired, adminOnly } = require('../middleware/auth');

const router = express.Router();
let productos = [...PRODUCTOS_DEMO];
let nextId = 15;

/** Catálogo público */
router.get('/', (req, res) => {
  return res.json({ ok: true, productos });
});

/** Crear producto (admin) */
router.post('/', authRequired, adminOnly, (req, res) => {
  const { nombre, descripcion, precio, stock, categoria, imagen } = req.body;
  if (!nombre || precio === undefined) {
    return res.status(400).json({ ok: false, mensaje: 'Nombre y precio obligatorios' });
  }
  const nuevo = {
    id: nextId++,
    nombre: nombre.trim(),
    descripcion: descripcion || '',
    precio: Number(precio),
    stock: Number(stock) || 0,
    categoria: categoria || 'General',
    imagen: imagen || null
  };
  productos.push(nuevo);
  return res.status(201).json({ ok: true, mensaje: 'Producto creado', id: nuevo.id });
});

/** Editar producto (admin) */
router.put('/:id', authRequired, adminOnly, (req, res) => {
  const id = parseInt(req.params.id);
  const index = productos.findIndex(p => p.id === id);
  if (index === -1) {
    return res.status(404).json({ ok: false, mensaje: 'Producto no encontrado' });
  }
  
  const { nombre, descripcion, precio, stock, categoria, imagen } = req.body;
  productos[index] = {
    ...productos[index],
    nombre: nombre || productos[index].nombre,
    descripcion: descripcion !== undefined ? descripcion : productos[index].descripcion,
    precio: precio !== undefined ? Number(precio) : productos[index].precio,
    stock: stock !== undefined ? Number(stock) : productos[index].stock,
    categoria: categoria || productos[index].categoria,
    imagen: imagen !== undefined ? imagen : productos[index].imagen
  };
  return res.json({ ok: true, mensaje: 'Producto actualizado' });
});

/** Eliminar producto (admin) */
router.delete('/:id', authRequired, adminOnly, (req, res) => {
  const id = parseInt(req.params.id);
  const initialLength = productos.length;
  productos = productos.filter(p => p.id !== id);
  if (productos.length === initialLength) {
    return res.status(404).json({ ok: false, mensaje: 'Producto no encontrado' });
  }
  return res.json({ ok: true, mensaje: 'Producto eliminado' });
});

module.exports = router;
