/**
 * Script para llenar la base de datos MySQL (ShopEasy) con datos de prueba.
 * Carga el administrador y los productos.
 */
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const { PRODUCTOS_DEMO } = require('../config/productosDemo');

async function main() {
  console.log('--- Conectando a MySQL (XAMPP) ---');
  const conn = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'shopeasy'
  });

  console.log('--- Iniciando Seed de Base de Datos ---');

  // 1. Seed de Usuario Admin
  const email = 'admin@shopeasy.com';
  const [rows] = await conn.execute('SELECT id FROM usuarios WHERE email = ?', [email]);
  if (rows.length === 0) {
    const hash = await bcrypt.hash('Admin123!', 10);
    await conn.execute(
      'INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, ?)',
      ['Administrador', email, hash, 'admin']
    );
    console.log('✓ Usuario admin creado:', email, '/ Admin123!');
  } else {
    console.log('• El usuario admin ya existe.');
  }

  // 2. Seed de Productos
  const [dbProds] = await conn.execute('SELECT COUNT(*) as count FROM productos');
  if (dbProds[0].count === 0) {
    console.log('Seeding productos...');
    for (const p of PRODUCTOS_DEMO) {
      await conn.execute(
        'INSERT INTO productos (nombre, descripcion, precio, stock, categoria, imagen) VALUES (?, ?, ?, ?, ?, ?)',
        [p.nombre, p.descripcion, p.precio, p.stock, p.categoria, p.imagen]
      );
    }
    console.log(`✓ ${PRODUCTOS_DEMO.length} productos insertados.`);
  } else {
    console.log('• Los productos ya existen en la base de datos.');
  }

  console.log('--- Seed completado con éxito ---');
  await conn.end();
}

main().catch((e) => {
  console.error('Error en seed:', e.message);
  process.exit(1);
});
