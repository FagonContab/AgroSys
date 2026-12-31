CREATE TABLE aquisicoes_animais (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  produtor_id INT UNSIGNED NOT NULL,
  area_id INT UNSIGNED NULL,
  data_compra DATE NULL,
  numero_nota_fiscal VARCHAR(60) NULL,
  fornecedor VARCHAR(150) NULL,
  referencia VARCHAR(60) NOT NULL,
  quantidade INT UNSIGNED NOT NULL,
  KEY idx_aquisicoes_produtor_data (produtor_id, data_compra),
  CONSTRAINT fk_aquisicao_produtor FOREIGN KEY (produtor_id) REFERENCES produtores(id) ON DELETE CASCADE,
  CONSTRAINT fk_aquisicao_area FOREIGN KEY (area_id) REFERENCES areas(id) ON DELETE SET NULL
);

ALTER TABLE animais
  ADD COLUMN aquisicao_id BIGINT UNSIGNED NULL,
  ADD CONSTRAINT fk_animal_aquisicao FOREIGN KEY (aquisicao_id) REFERENCES aquisicoes_animais(id) ON DELETE SET NULL;

ALTER TABLE lancamentos_financeiros
  ADD COLUMN despesa_venda_id BIGINT UNSIGNED NULL,
  ADD COLUMN despesa_aquisicao_id BIGINT UNSIGNED NULL,
  ADD CONSTRAINT fk_despesa_venda FOREIGN KEY (despesa_venda_id) REFERENCES vendas(id) ON DELETE SET NULL,
  ADD CONSTRAINT fk_despesa_aquisicao FOREIGN KEY (despesa_aquisicao_id) REFERENCES aquisicoes_animais(id) ON DELETE SET NULL;

-- Notas antigas podem ter mais de um lote. Sem nota e fornecedor, use o prefixo do lote, se houver.
CREATE TEMPORARY TABLE aquisicoes_legado (
  animal_id INT UNSIGNED PRIMARY KEY,
  aquisicao_id BIGINT UNSIGNED NOT NULL,
  KEY (aquisicao_id)
) AS
SELECT id AS animal_id,
       MIN(id) OVER (
         PARTITION BY produtor_id, data_compra,
           CAST(CASE
             WHEN NULLIF(TRIM(numero_nota_fiscal), '') IS NOT NULL AND NULLIF(TRIM(fornecedor), '') IS NOT NULL
               THEN JSON_ARRAY('nota', TRIM(fornecedor), TRIM(numero_nota_fiscal))
             WHEN brinco REGEXP '^[A-Za-z]+-[0-9]+$'
               THEN JSON_ARRAY('lote', fornecedor, numero_nota_fiscal, SUBSTRING_INDEX(brinco, '-', 1))
             ELSE JSON_ARRAY('animal', id)
           END AS CHAR(400))
       ) AS aquisicao_id
FROM animais
WHERE origem = 'COMPRA' AND data_compra IS NOT NULL AND aquisicao_id IS NULL;

START TRANSACTION;

INSERT INTO aquisicoes_animais
  (id, produtor_id, area_id, data_compra, numero_nota_fiscal, fornecedor, referencia, quantidade)
SELECT a.id, a.produtor_id, a.area_id, a.data_compra, a.numero_nota_fiscal, a.fornecedor, a.brinco, grupo.quantidade
FROM (SELECT aquisicao_id, COUNT(*) AS quantidade FROM aquisicoes_legado GROUP BY aquisicao_id) grupo
JOIN animais a ON a.id = grupo.aquisicao_id;

UPDATE animais a JOIN aquisicoes_legado legado ON legado.animal_id = a.id
SET a.aquisicao_id = legado.aquisicao_id;

COMMIT;
DROP TEMPORARY TABLE aquisicoes_legado;
