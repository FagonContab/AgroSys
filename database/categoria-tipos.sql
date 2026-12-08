USE agrosys;

ALTER TABLE categorias_despesa
  ADD COLUMN receita BOOLEAN NOT NULL DEFAULT FALSE AFTER nome,
  ADD COLUMN despesa BOOLEAN NOT NULL DEFAULT TRUE AFTER receita;

-- Categorias já cadastradas eram usadas exclusivamente como despesas.
UPDATE categorias_despesa SET despesa = TRUE WHERE despesa = FALSE AND receita = FALSE;

-- Preserva as categorias e subcategorias já utilizadas em receitas.
INSERT IGNORE INTO categorias_despesa (produtor_id, nome, receita, despesa)
SELECT produtor_id, TRIM(categoria), TRUE, FALSE
FROM lancamentos_financeiros
WHERE tipo = 'ENTRADA' AND TRIM(COALESCE(categoria, '')) <> ''
GROUP BY produtor_id, TRIM(categoria);

UPDATE categorias_despesa c
JOIN (
  SELECT produtor_id, TRIM(categoria) AS nome
  FROM lancamentos_financeiros
  WHERE tipo = 'ENTRADA' AND TRIM(COALESCE(categoria, '')) <> ''
  GROUP BY produtor_id, TRIM(categoria)
) r ON r.produtor_id = c.produtor_id AND r.nome = c.nome
SET c.receita = TRUE;

INSERT IGNORE INTO subcategorias_despesa (categoria_id, nome)
SELECT c.id, TRIM(l.subcategoria)
FROM categorias_despesa c
JOIN lancamentos_financeiros l
  ON l.produtor_id = c.produtor_id AND l.categoria = c.nome
WHERE l.tipo = 'ENTRADA'
  AND TRIM(COALESCE(l.subcategoria, '')) <> ''
GROUP BY c.id, TRIM(l.subcategoria);

INSERT INTO subcategorias_despesa (categoria_id, nome)
SELECT c.id, 'Geral'
FROM categorias_despesa c
LEFT JOIN subcategorias_despesa s ON s.categoria_id = c.id
WHERE s.id IS NULL;
