START TRANSACTION;

-- Inclui no catálogo os tipos que já usavam cada categoria nos lançamentos.
INSERT INTO categorias_despesa (produtor_id, nome, receita, despesa)
SELECT historico.produtor_id, historico.nome, historico.eh_receita, historico.eh_despesa
FROM (
  SELECT produtor_id, TRIM(categoria) AS nome,
         MAX(tipo = 'ENTRADA') AS eh_receita,
         MAX(tipo IN ('SAIDA', 'COMPRA_GADO')) AS eh_despesa
  FROM lancamentos_financeiros
  WHERE TRIM(COALESCE(categoria, '')) <> ''
    AND tipo IN ('ENTRADA', 'SAIDA', 'COMPRA_GADO')
  GROUP BY produtor_id, TRIM(categoria)
) AS historico
ON DUPLICATE KEY UPDATE
  receita = GREATEST(categorias_despesa.receita, historico.eh_receita),
  despesa = GREATEST(categorias_despesa.despesa, historico.eh_despesa);

INSERT INTO subcategorias_despesa (categoria_id, nome)
SELECT DISTINCT c.id, TRIM(l.subcategoria)
FROM lancamentos_financeiros l
JOIN categorias_despesa c ON c.produtor_id = l.produtor_id AND c.nome = TRIM(l.categoria)
WHERE TRIM(COALESCE(l.subcategoria, '')) <> ''
ON DUPLICATE KEY UPDATE nome = subcategorias_despesa.nome;

-- Disponibiliza uma opção nas categorias usadas que ainda não têm subcategorias.
INSERT INTO subcategorias_despesa (categoria_id, nome)
SELECT c.id, 'Geral'
FROM categorias_despesa c
WHERE EXISTS (
  SELECT 1 FROM lancamentos_financeiros l
  WHERE l.produtor_id = c.produtor_id AND TRIM(l.categoria) = c.nome
)
AND NOT EXISTS (SELECT 1 FROM subcategorias_despesa s WHERE s.categoria_id = c.id)
ON DUPLICATE KEY UPDATE nome = subcategorias_despesa.nome;

COMMIT;
