const { conectarDB } = require('../config/db');

async function main() {
  console.log('--- Iniciando Seed de Base de Datos SQLite ---');
  await conectarDB();
  console.log('✓ Base de datos conectada e inicializada con éxito.');
  console.log('--- Seed completado ---');
}

main().catch((e) => {
  console.error('Error en seed:', e.message);
  process.exit(1);
});
