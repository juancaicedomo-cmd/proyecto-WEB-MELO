const { conectarDB } = require('./config/db');

async function test() {
  console.log('Probando conexión a la base de datos SQLite...');
  try {
    const db = await conectarDB();
    const tables = await db.all("SELECT name FROM sqlite_master WHERE type='table'");
    console.log('Tablas encontradas en la base de datos:');
    tables.forEach(t => console.log(`  - ${t.name}`));
    console.log('\n¡Conexión exitosa! SQLite está listo para usarse.');
    process.exit(0);
  } catch (e) {
    console.error('Error al conectar a la base de datos:', e.message);
    process.exit(1);
  }
}

test();
