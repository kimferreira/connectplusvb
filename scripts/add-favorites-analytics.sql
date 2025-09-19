-- Criar tabela de favoritos
CREATE TABLE IF NOT EXISTS favorites (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  merchant_id UUID NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, merchant_id)
);

-- Criar índices para favoritos
CREATE INDEX IF NOT EXISTS idx_favorites_user_id ON favorites(user_id);
CREATE INDEX IF NOT EXISTS idx_favorites_merchant_id ON favorites(merchant_id);

-- Criar tabela de analytics para lojistas
CREATE TABLE IF NOT EXISTS merchant_analytics (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  merchant_id UUID NOT NULL,
  date DATE NOT NULL,
  views INTEGER DEFAULT 0,
  clicks INTEGER DEFAULT 0,
  favorites INTEGER DEFAULT 0,
  searches INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(merchant_id, date)
);

-- Criar índices para analytics
CREATE INDEX IF NOT EXISTS idx_analytics_merchant_id ON merchant_analytics(merchant_id);
CREATE INDEX IF NOT EXISTS idx_analytics_date ON merchant_analytics(date);

-- Criar tabela de uploads de imagens
CREATE TABLE IF NOT EXISTS merchant_images (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  merchant_id UUID NOT NULL,
  image_url TEXT NOT NULL,
  image_type VARCHAR(20) NOT NULL CHECK (image_type IN ('logo', 'gallery')),
  file_name VARCHAR(255),
  file_size INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Criar índices para imagens
CREATE INDEX IF NOT EXISTS idx_merchant_images_merchant_id ON merchant_images(merchant_id);
CREATE INDEX IF NOT EXISTS idx_merchant_images_type ON merchant_images(image_type);

-- Inserir alguns dados de exemplo para analytics
INSERT INTO merchant_analytics (merchant_id, date, views, clicks, favorites, searches) VALUES
  ('550e8400-e29b-41d4-a716-446655440001', CURRENT_DATE - INTERVAL '7 days', 45, 12, 8, 15),
  ('550e8400-e29b-41d4-a716-446655440001', CURRENT_DATE - INTERVAL '6 days', 52, 18, 10, 22),
  ('550e8400-e29b-41d4-a716-446655440001', CURRENT_DATE - INTERVAL '5 days', 38, 9, 6, 11),
  ('550e8400-e29b-41d4-a716-446655440001', CURRENT_DATE - INTERVAL '4 days', 67, 25, 15, 28),
  ('550e8400-e29b-41d4-a716-446655440001', CURRENT_DATE - INTERVAL '3 days', 71, 31, 18, 35),
  ('550e8400-e29b-41d4-a716-446655440001', CURRENT_DATE - INTERVAL '2 days', 58, 22, 12, 19),
  ('550e8400-e29b-41d4-a716-446655440001', CURRENT_DATE - INTERVAL '1 day', 83, 38, 22, 41),
  ('550e8400-e29b-41d4-a716-446655440002', CURRENT_DATE - INTERVAL '7 days', 32, 8, 5, 12),
  ('550e8400-e29b-41d4-a716-446655440002', CURRENT_DATE - INTERVAL '6 days', 28, 6, 3, 9),
  ('550e8400-e29b-41d4-a716-446655440002', CURRENT_DATE - INTERVAL '5 days', 41, 15, 9, 18),
  ('550e8400-e29b-41d4-a716-446655440002', CURRENT_DATE - INTERVAL '4 days', 35, 11, 7, 14),
  ('550e8400-e29b-41d4-a716-446655440002', CURRENT_DATE - INTERVAL '3 days', 49, 19, 11, 23),
  ('550e8400-e29b-41d4-a716-446655440002', CURRENT_DATE - INTERVAL '2 days', 44, 16, 8, 20),
  ('550e8400-e29b-41d4-a716-446655440002', CURRENT_DATE - INTERVAL '1 day', 56, 24, 14, 29);
