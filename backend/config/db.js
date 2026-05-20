const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
const path = require('path');
const fs = require('fs');
const bcrypt = require('bcryptjs');
const { PRODUCTOS_DEMO } = require('./productosDemo');

let db = null;

async function conectarDB() {
  if (db) return db;

  const dbPath = path.join(__dirname, '../../database/shopeasy.db');
  
  // Asegurar que exista la carpeta database
  const dbDir = path.dirname(dbPath);
  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }

  db = await open({
    filename: dbPath,
    driver: sqlite3.Database
  });

  // Habilitar soporte de claves foráneas
  await db.run('PRAGMA foreign_keys = ON;');

  // Inicializar tablas desde el archivo schema.sql
  const schemaPath = path.join(__dirname, '../../database/schema.sql');
  if (fs.existsSync(schemaPath)) {
    const schema = fs.readFileSync(schemaPath, 'utf8');
    const commands = schema
      .split(';')
      .map(cmd => cmd.trim())
      .filter(cmd => cmd.length > 0 && !cmd.startsWith('--'));

    for (const cmd of commands) {
      await db.run(cmd);
    }
  }

  // Insertar usuario administrador por defecto
  const adminEmail = 'admin@shopeasy.com';
  const admin = await db.get('SELECT id FROM usuarios WHERE email = ?', [adminEmail]);
  if (!admin) {
    const hash = await bcrypt.hash('Admin123!', 10);
    await db.run(
      'INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, ?)',
      ['Administrador', adminEmail, hash, 'admin']
    );
  }

  // Insertar productos demo si la tabla está vacía
  const countRes = await db.get('SELECT COUNT(*) as count FROM productos');
  if (countRes.count === 0) {
    for (const p of PRODUCTOS_DEMO) {
      await db.run(
        'INSERT INTO productos (id, nombre, descripcion, precio, stock, categoria, imagen) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [p.id, p.nombre, p.descripcion, p.precio, p.stock, p.categoria, p.imagen]
      );
    }
  }

  return db;
}

module.exports = { conectarDB };
