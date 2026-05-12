const mysql = require('mysql2/promise');
require('dotenv').config();

const passwords = ['', 'root', 'admin', '1234', '123456', 'root123', 'Admin123!', 'password', '12345678', 'mysql', 'user', 'developer'];

async function test() {
  for (const pw of passwords) {
    console.log(`Testing with password: "${pw}"`);
    try {
      const conn = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT) || 3306,
        user: process.env.DB_USER || 'root',
        password: pw
      });
      console.log(`SUCCESS! Password is: "${pw}"`);
      await conn.end();
      process.exit(0);
    } catch (e) {
      console.log(`Failed: ${e.code}`);
    }
  }
  console.log('None of the common passwords worked.');
  process.exit(1);
}

test();
