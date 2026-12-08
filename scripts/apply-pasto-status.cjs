const path = require('node:path');
const dotenv = require('../backend/node_modules/dotenv');
const mysql = require('../backend/node_modules/mysql2/promise');

dotenv.config({ path: path.resolve(__dirname, '../backend/.env') });

async function executar() {
  const conexao = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
  });
  const [colunas] = await conexao.query(
    'SELECT COUNT(1) AS total FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=? AND TABLE_NAME=? AND COLUMN_NAME=?',
    [process.env.DB_NAME, 'pastos', 'ativo']
  );
  if (!Number(colunas[0].total)) {
    await conexao.query('ALTER TABLE pastos ADD COLUMN ativo BOOLEAN NOT NULL DEFAULT TRUE AFTER observacoes');
    console.log('Migração de status dos pastos aplicada.');
  } else {
    console.log('Migração de status dos pastos já estava aplicada.');
  }
  await conexao.end();
}

executar().catch((erro) => {
  console.error(erro.message);
  process.exitCode = 1;
});
