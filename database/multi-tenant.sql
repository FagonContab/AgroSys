-- AgroSys: migração para banco compartilhado multi-cliente.
-- Os dados existentes são atribuídos ao primeiro produtor ativo cadastrado.
-- Faça backup antes de executar em produção.

SET @produtor_padrao := (SELECT id FROM produtores WHERE ativo = TRUE ORDER BY id LIMIT 1);

ALTER TABLE areas ADD COLUMN produtor_id INT UNSIGNED NULL AFTER id;
ALTER TABLE pastos ADD COLUMN produtor_id INT UNSIGNED NULL AFTER id;
ALTER TABLE animais ADD COLUMN produtor_id INT UNSIGNED NULL AFTER id;
ALTER TABLE eventos_agenda ADD COLUMN produtor_id INT UNSIGNED NULL AFTER id;
ALTER TABLE contas_bancarias ADD COLUMN produtor_id INT UNSIGNED NULL AFTER id;
ALTER TABLE categorias_despesa ADD COLUMN produtor_id INT UNSIGNED NULL AFTER id;
ALTER TABLE lancamentos_financeiros ADD COLUMN produtor_id INT UNSIGNED NULL AFTER id;
ALTER TABLE titulos_financeiros ADD COLUMN produtor_id INT UNSIGNED NULL AFTER id;
ALTER TABLE vendas ADD COLUMN produtor_id INT UNSIGNED NULL AFTER id;

UPDATE areas SET produtor_id = @produtor_padrao WHERE produtor_id IS NULL;
UPDATE pastos SET produtor_id = @produtor_padrao WHERE produtor_id IS NULL;
UPDATE animais SET produtor_id = @produtor_padrao WHERE produtor_id IS NULL;
UPDATE eventos_agenda SET produtor_id = @produtor_padrao WHERE produtor_id IS NULL;
UPDATE contas_bancarias SET produtor_id = @produtor_padrao WHERE produtor_id IS NULL;
UPDATE categorias_despesa SET produtor_id = @produtor_padrao WHERE produtor_id IS NULL;
UPDATE lancamentos_financeiros SET produtor_id = @produtor_padrao WHERE produtor_id IS NULL;
UPDATE titulos_financeiros SET produtor_id = @produtor_padrao WHERE produtor_id IS NULL;
UPDATE vendas SET produtor_id = @produtor_padrao WHERE produtor_id IS NULL;

ALTER TABLE areas MODIFY produtor_id INT UNSIGNED NOT NULL;
ALTER TABLE pastos MODIFY produtor_id INT UNSIGNED NOT NULL;
ALTER TABLE animais MODIFY produtor_id INT UNSIGNED NOT NULL;
ALTER TABLE eventos_agenda MODIFY produtor_id INT UNSIGNED NOT NULL;
ALTER TABLE contas_bancarias MODIFY produtor_id INT UNSIGNED NOT NULL;
ALTER TABLE categorias_despesa MODIFY produtor_id INT UNSIGNED NOT NULL;
ALTER TABLE lancamentos_financeiros MODIFY produtor_id INT UNSIGNED NOT NULL;
ALTER TABLE titulos_financeiros MODIFY produtor_id INT UNSIGNED NOT NULL;
ALTER TABLE vendas MODIFY produtor_id INT UNSIGNED NOT NULL;

ALTER TABLE areas DROP INDEX inscricao, ADD UNIQUE KEY uq_area_produtor_inscricao (produtor_id, inscricao),
  ADD CONSTRAINT fk_area_produtor FOREIGN KEY (produtor_id) REFERENCES produtores(id);
ALTER TABLE pastos ADD KEY idx_pasto_produtor (produtor_id),
  ADD CONSTRAINT fk_pasto_produtor FOREIGN KEY (produtor_id) REFERENCES produtores(id);
ALTER TABLE animais DROP INDEX uk_animais_brinco, ADD UNIQUE KEY uq_animal_produtor_brinco (produtor_id, brinco),
  ADD CONSTRAINT fk_animal_produtor FOREIGN KEY (produtor_id) REFERENCES produtores(id);
ALTER TABLE eventos_agenda ADD KEY idx_evento_produtor (produtor_id),
  ADD CONSTRAINT fk_evento_produtor FOREIGN KEY (produtor_id) REFERENCES produtores(id);
ALTER TABLE contas_bancarias ADD KEY idx_conta_produtor (produtor_id),
  ADD CONSTRAINT fk_conta_produtor FOREIGN KEY (produtor_id) REFERENCES produtores(id);
ALTER TABLE categorias_despesa DROP INDEX nome, ADD UNIQUE KEY uq_categoria_produtor_nome (produtor_id, nome),
  ADD CONSTRAINT fk_categoria_produtor FOREIGN KEY (produtor_id) REFERENCES produtores(id);
ALTER TABLE lancamentos_financeiros ADD KEY idx_lancamento_produtor (produtor_id),
  ADD CONSTRAINT fk_lancamento_produtor FOREIGN KEY (produtor_id) REFERENCES produtores(id);
ALTER TABLE titulos_financeiros ADD KEY idx_titulo_produtor (produtor_id),
  ADD CONSTRAINT fk_titulo_produtor FOREIGN KEY (produtor_id) REFERENCES produtores(id);
ALTER TABLE vendas ADD KEY idx_venda_produtor (produtor_id),
  ADD CONSTRAINT fk_venda_produtor FOREIGN KEY (produtor_id) REFERENCES produtores(id);

-- Garante que associações e sessões só apontem para clientes válidos.
ALTER TABLE produtor_usuarios ADD COLUMN ativo BOOLEAN NOT NULL DEFAULT TRUE AFTER perfil;
CREATE INDEX idx_produtor_usuario_ativo ON produtor_usuarios (usuario_id, ativo, produtor_id);

CREATE TABLE administradores_plataforma (
  usuario_id INT UNSIGNED NOT NULL,
  criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (usuario_id),
  CONSTRAINT fk_admin_plataforma_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

INSERT IGNORE INTO administradores_plataforma(usuario_id)
SELECT pu.usuario_id FROM produtor_usuarios pu
WHERE pu.perfil='ADMIN' AND pu.ativo=TRUE;
