CREATE TABLE IF NOT EXISTS fornecedores_clientes (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  produtor_id INT UNSIGNED NOT NULL,
  nome VARCHAR(150) NOT NULL,
  documento VARCHAR(30) NULL,
  telefone VARCHAR(30) NULL,
  endereco VARCHAR(255) NULL,
  cliente BOOLEAN NOT NULL DEFAULT FALSE,
  fornecedor BOOLEAN NOT NULL DEFAULT FALSE,
  ativo BOOLEAN NOT NULL DEFAULT TRUE,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  atualizado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_fornecedor_cliente_produtor_nome (produtor_id,nome),
  KEY idx_fornecedor_cliente_perfil (produtor_id,ativo,cliente,fornecedor),
  CONSTRAINT fk_fornecedor_cliente_produtor FOREIGN KEY (produtor_id) REFERENCES produtores(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Consolida todos os nomes usados anteriormente, preservando o escopo de cada produtor.
INSERT INTO fornecedores_clientes (produtor_id,nome,cliente,fornecedor)
SELECT produtor_id,nome,MAX(cliente),MAX(fornecedor)
FROM (
  SELECT produtor_id,TRIM(fornecedor_cliente) nome,tipo='ENTRADA' cliente,tipo<>'ENTRADA' fornecedor
    FROM lancamentos_financeiros WHERE NULLIF(TRIM(fornecedor_cliente),'') IS NOT NULL
  UNION ALL
  SELECT produtor_id,TRIM(fornecedor),FALSE,TRUE FROM animais WHERE NULLIF(TRIM(fornecedor),'') IS NOT NULL
  UNION ALL
  SELECT produtor_id,TRIM(comprador_nome),TRUE,FALSE FROM vendas WHERE NULLIF(TRIM(comprador_nome),'') IS NOT NULL
  UNION ALL
  SELECT produtor_id,TRIM(fornecedor),tipo='RECEBER',tipo='PAGAR' FROM titulos_financeiros WHERE NULLIF(TRIM(fornecedor),'') IS NOT NULL
) origem GROUP BY produtor_id,nome
ON DUPLICATE KEY UPDATE cliente=cliente OR VALUES(cliente),fornecedor=fornecedor OR VALUES(fornecedor);

-- Aproveita os dados mais completos existentes nas vendas.
UPDATE fornecedores_clientes fc
JOIN vendas v ON v.produtor_id=fc.produtor_id AND TRIM(v.comprador_nome)=fc.nome
SET fc.documento=COALESCE(fc.documento,NULLIF(TRIM(v.comprador_documento),'')),
    fc.telefone=COALESCE(fc.telefone,NULLIF(TRIM(v.comprador_telefone),'')),
    fc.endereco=COALESCE(fc.endereco,NULLIF(TRIM(v.comprador_endereco),''));

ALTER TABLE lancamentos_financeiros ADD COLUMN fornecedor_cliente_id BIGINT UNSIGNED NULL AFTER fornecedor_cliente;
UPDATE lancamentos_financeiros l
JOIN fornecedores_clientes fc ON fc.produtor_id=l.produtor_id AND fc.nome=TRIM(l.fornecedor_cliente)
SET l.fornecedor_cliente_id=fc.id;
ALTER TABLE lancamentos_financeiros
  ADD KEY idx_lancamento_fornecedor_cliente (fornecedor_cliente_id),
  ADD CONSTRAINT fk_lancamento_fornecedor_cliente FOREIGN KEY (fornecedor_cliente_id) REFERENCES fornecedores_clientes(id) ON DELETE RESTRICT;
