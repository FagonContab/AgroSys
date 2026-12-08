USE agrosys;

CREATE TABLE IF NOT EXISTS subcategorias_despesa (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  categoria_id INT UNSIGNED NOT NULL,
  nome VARCHAR(100) NOT NULL,
  criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_subcategoria_categoria_nome (categoria_id, nome),
  CONSTRAINT fk_subcategoria_categoria
    FOREIGN KEY (categoria_id) REFERENCES categorias_despesa (id)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Preserva as subcategorias já digitadas em lançamentos existentes.
INSERT IGNORE INTO subcategorias_despesa (categoria_id, nome)
SELECT c.id, TRIM(l.subcategoria)
FROM categorias_despesa c
JOIN lancamentos_financeiros l
  ON l.produtor_id = c.produtor_id AND l.categoria = c.nome
WHERE l.tipo = 'SAIDA'
  AND l.subcategoria IS NOT NULL
  AND TRIM(l.subcategoria) <> ''
GROUP BY c.id, TRIM(l.subcategoria);

-- Garante uma opção inicial para categorias que ainda não possuem subdivisão.
INSERT INTO subcategorias_despesa (categoria_id, nome)
SELECT c.id, 'Geral'
FROM categorias_despesa c
LEFT JOIN subcategorias_despesa s ON s.categoria_id = c.id
WHERE s.id IS NULL;
