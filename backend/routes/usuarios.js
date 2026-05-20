const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { authRequired, adminOnly } = require('../middleware/auth');
const { conectarDB } = require('../config/db');

const router = express.Router();

const JWT_SECRET = () => process.env.JWT_SECRET || 'dev_secret';
const JWT_EXPIRES = '7d';

/** Registro de nuevo usuario */
router.post('/register', async (req, res) => {
  const { nombre, email, password } = req.body;
  if (!nombre || !email || !password) {
    return res.status(400).json({ ok: false, mensaje: 'Nombre, email y contraseña son obligatorios' });
  }
  if (password.length < 6) {
    return res.status(400).json({ ok: false, mensaje: 'La contraseña debe tener al menos 6 caracteres' });
  }
  
  try {
    const db = await conectarDB();
    const emailLower = email.trim().toLowerCase();
    
    const existe = await db.get('SELECT id FROM usuarios WHERE email = ?', [emailLower]);
    if (existe) {
      return res.status(409).json({ ok: false, mensaje: 'El email ya está registrado' });
    }

    const hash = await bcrypt.hash(password, 10);
    const result = await db.run(
      'INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, ?)',
      [nombre.trim(), emailLower, hash, 'cliente']
    );

    return res.status(201).json({ ok: true, mensaje: 'Usuario registrado', usuarioId: result.lastID });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ ok: false, mensaje: 'Error interno del servidor' });
  }
});

/** Inicio de sesión */
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ ok: false, mensaje: 'Email y contraseña son obligatorios' });
  }
  
  try {
    const db = await conectarDB();
    const emailLower = email.trim().toLowerCase();

    const u = await db.get('SELECT * FROM usuarios WHERE email = ?', [emailLower]);
    if (!u) {
      return res.status(401).json({ ok: false, mensaje: 'Credenciales incorrectas (El usuario no existe)' });
    }
    
    const ok = await bcrypt.compare(password, u.password);
    if (!ok) {
      return res.status(401).json({ ok: false, mensaje: 'Credenciales incorrectas (Contraseña inválida)' });
    }
    
    const token = jwt.sign({ id: u.id, email: u.email, rol: u.rol }, JWT_SECRET(), { expiresIn: JWT_EXPIRES });
    return res.json({
      ok: true,
      token,
      usuario: { id: u.id, nombre: u.nombre, email: u.email, rol: u.rol },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ ok: false, mensaje: 'Error interno del servidor' });
  }
});

/** Listar usuarios (admin) */
router.get('/', authRequired, adminOnly, async (req, res) => {
  try {
    const db = await conectarDB();
    const rows = await db.all('SELECT id, nombre, email, rol FROM usuarios');
    return res.json({ ok: true, usuarios: rows });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ ok: false, mensaje: 'Error interno del servidor' });
  }
});

module.exports = router;
