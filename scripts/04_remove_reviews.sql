-- Remove todas as funcionalidades de avaliações do sistema
-- Este script remove tabelas e campos relacionados a reviews/ratings

-- Remove a tabela de reviews
DROP TABLE IF EXISTS store_reviews;

-- Remove campos de rating da tabela stores
ALTER TABLE stores 
DROP COLUMN IF EXISTS rating,
DROP COLUMN IF EXISTS total_reviews;

-- Remove índices relacionados a reviews se existirem
DROP INDEX IF EXISTS idx_store_reviews_store_id;
