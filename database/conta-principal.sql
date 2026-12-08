ALTER TABLE contas_bancarias
  ADD COLUMN principal BOOLEAN NOT NULL DEFAULT FALSE AFTER saldo_inicial;

CREATE INDEX idx_conta_principal
  ON contas_bancarias (produtor_id, principal);
