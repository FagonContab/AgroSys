CREATE TABLE IF NOT EXISTS pesagens_animais (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  produtor_id INT UNSIGNED NOT NULL,
  animal_id INT UNSIGNED NOT NULL,
  data_pesagem DATE NOT NULL,
  peso DECIMAL(10,2) NOT NULL,
  criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_pesagem_animal_data (animal_id, data_pesagem),
  KEY idx_pesagem_produtor_data (produtor_id, data_pesagem),
  CONSTRAINT fk_pesagem_produtor FOREIGN KEY (produtor_id) REFERENCES produtores(id),
  CONSTRAINT fk_pesagem_animal FOREIGN KEY (animal_id) REFERENCES animais(id) ON DELETE CASCADE
);

-- Preserva como primeira medição o peso já informado no cadastro/aquisição.
INSERT IGNORE INTO pesagens_animais (produtor_id, animal_id, data_pesagem, peso)
SELECT produtor_id, id, COALESCE(data_compra, DATE(criado_em)), peso
FROM animais
WHERE produtor_id IS NOT NULL AND peso IS NOT NULL AND peso > 0;
