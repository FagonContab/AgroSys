-- Permite manter um pasto no histórico sem disponibilizá-lo para novas movimentações.
ALTER TABLE pastos
  ADD COLUMN ativo BOOLEAN NOT NULL DEFAULT TRUE AFTER observacoes;
