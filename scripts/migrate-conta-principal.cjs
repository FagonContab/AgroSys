const path = require('node:path');
const dotenv = require('../backend/node_modules/dotenv');
const mysql = require('../backend/node_modules/mysql2/promise');

dotenv.config({ path: path.resolve(__dirname, '../backend/.env') });

async function executar() {
  const conexao = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'agrosys'
  });

  try {
    const [colunas] = await conexao.query(
      "SELECT 1 FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='contas_bancarias' AND COLUMN_NAME='principal'"
    );
    if (!colunas.length) {
      await conexao.query('ALTER TABLE contas_bancarias ADD COLUMN principal BOOLEAN NOT NULL DEFAULT FALSE AFTER saldo_inicial');
    }

    const [indices] = await conexao.query(
      "SELECT 1 FROM information_schema.STATISTICS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='contas_bancarias' AND INDEX_NAME='idx_conta_principal'"
    );
    if (!indices.length) {
      await conexao.query('CREATE INDEX idx_conta_principal ON contas_bancarias (produtor_id, principal)');
    }
  } finally {
    await conexao.end();
  }
}

executar()
  .then(() => console.log('Migração conta principal aplicada.'))
  .catch((erro) => {
    console.error(erro instanceof Error ? erro.message : erro);
    process.exitCode = 1;
  });
