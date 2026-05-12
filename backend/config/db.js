const mysql = require('mysql2/promise');

// Configuración básica para XAMPP o MySQL local
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '', // Por defecto XAMPP no tiene contraseña
  database: 'shopeasy',
  port: 3306
});

module.exports = pool;


