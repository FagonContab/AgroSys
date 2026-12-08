-- Detalhes adicionais do cadastro de pastos.
ALTER TABLE pastos
  ADD COLUMN link_gps VARCHAR(2048) NULL AFTER capacidade,
  ADD COLUMN area_ha DECIMAL(12,4) NULL AFTER link_gps,
  ADD COLUMN observacoes TEXT NULL AFTER area_ha;
