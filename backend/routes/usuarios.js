const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { authRequired, adminOnly } = require('../middleware/auth');

const router = express.Router();

const JWT_SECRET = () => process.env.JWT_SECRET || 'dev_secret';
const JWT_EXPIRES = '7d';

let usuarios = [
  {
    id: 1,
    nombre: 'Administrador',
    email: 'admin@shopeasy.com',
    password: bcrypt.hashSync('Admin123!', 10),
    rol: 'admin'
  }
];
let nextId = 2;

/** Registro de nuevo usuario */
router.post('/register', async (req, res) => {
  const { nombre, email, password } = req.body;
  if (!nombre || !email || !password) {
    return res.status(400).json({ ok: false, mensaje: 'Nombre, email y contraseña son obligatorios' });
  }
  if (password.length < 6) {
    return res.status(400).json({ ok: false, mensaje: 'La contraseña debe tener al menos 6 caracteres' });
  }
  
  const emailLower = email.trim().toLowerCase();
  const existe = usuarios.find(u => u.email === emailLower);
  if (existe) {
    return res.status(409).json({ ok: false, mensaje: 'El email ya está registrado' });
  }

  const hash = await bcrypt.hash(password, 10);
  const nuevo = {
    id: nextId++,
    nombre: nombre.trim(),
    email: emailLower,
    password: hash,
    rol: 'cliente'
  };
  usuarios.push(nuevo);

  return res.status(201).json({ ok: true, mensaje: 'Usuario registrado', usuarioId: nuevo.id });
});

/** Inicio de sesión */
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ ok: false, mensaje: 'Email y contraseña son obligatorios' });
  }
  const emailLower = email.trim().toLowerCase();

  const u = usuarios.find(x => x.email === emailLower);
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
});

/** Listar usuarios (admin) */
router.get('/', authRequired, adminOnly, (req, res) => {
  const usersPublic = usuarios.map(u => ({ id: u.id, nombre: u.nombre, email: u.email, rol: u.rol }));
  return res.json({ ok: true, usuarios: usersPublic });
});

module.exports = router;
