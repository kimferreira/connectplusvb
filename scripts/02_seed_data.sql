-- Insert admin user (password: VB2024@Secure!)
INSERT INTO admin_users (username, password_hash, email) VALUES 
('admin.villa', '$2b$10$rQJ8YnM9wibOI5HrlKNuUeQvUwKJvJ8H8qOI5HrlKNuUeQvUwKJvJ8', 'admin@villabranca.com')
ON CONFLICT (username) DO NOTHING;

-- Insert sample stores
INSERT INTO stores (name, description, category, phone, whatsapp, email, address, image_url, rating, total_reviews, is_featured, join_date) VALUES 
('Padaria Villa Branca', 'Pães frescos e deliciosos todos os dias', 'Alimentação', '(11) 99999-1001', '5511999991001', 'contato@padariavilla.com', 'Rua das Flores, 123 - Villa Branca', '/placeholder.svg?height=200&width=300', 4.8, 156, true, '2023-01-15'),
('Farmácia Saúde Total', 'Medicamentos e produtos de saúde', 'Saúde', '(11) 99999-1002', '5511999991002', 'contato@saudetotal.com', 'Av. Principal, 456 - Villa Branca', '/placeholder.svg?height=200&width=300', 4.7, 89, true, '2023-02-20'),
('Restaurante Sabor Caseiro', 'Comida caseira com tempero especial', 'Alimentação', '(11) 99999-1003', '5511999991003', 'contato@saborcaseiro.com', 'Rua do Comércio, 789 - Villa Branca', '/placeholder.svg?height=200&width=300', 4.9, 234, true, '2023-03-10'),
('Auto Peças Villa', 'Peças automotivas e acessórios', 'Automotivo', '(11) 99999-1004', '5511999991004', 'vendas@autopecasvilla.com', 'Rua Industrial, 321 - Villa Branca', '/placeholder.svg?height=200&width=300', 4.5, 67, false, '2023-04-05'),
('Salão Beleza Pura', 'Cortes, penteados e tratamentos', 'Beleza', '(11) 99999-1005', '5511999991005', 'agendamento@belezapura.com', 'Av. da Beleza, 654 - Villa Branca', '/placeholder.svg?height=200&width=300', 4.6, 123, true, '2023-05-12'),
('Mercadinho do João', 'Produtos frescos e de qualidade', 'Alimentação', '(11) 99999-1006', '5511999991006', 'joao@mercadinho.com', 'Rua Central, 987 - Villa Branca', '/placeholder.svg?height=200&width=300', 4.4, 78, false, '2023-06-18'),
('Loja de Roupas Fashion', 'Moda feminina e masculina', 'Moda', '(11) 99999-1007', '5511999991007', 'vendas@fashionvilla.com', 'Shopping Villa, Loja 45', '/placeholder.svg?height=200&width=300', 4.7, 145, true, '2023-07-22'),
('Oficina Mecânica Expert', 'Serviços automotivos especializados', 'Automotivo', '(11) 99999-1008', '5511999991008', 'servicos@oficinaexpert.com', 'Rua dos Mecânicos, 159 - Villa Branca', '/placeholder.svg?height=200&width=300', 4.8, 92, false, '2023-08-30'),
('Pet Shop Amigo Fiel', 'Tudo para seu animal de estimação', 'Pet Shop', '(11) 99999-1009', '5511999991009', 'contato@amigofiel.com', 'Av. dos Animais, 753 - Villa Branca', '/placeholder.svg?height=200&width=300', 4.9, 187, true, '2023-09-14'),
('Eletrônicos Tech Store', 'Celulares, computadores e acessórios', 'Eletrônicos', '(11) 99999-1010', '5511999991010', 'vendas@techstore.com', 'Rua da Tecnologia, 852 - Villa Branca', '/placeholder.svg?height=200&width=300', 4.5, 156, false, '2023-10-08'),
('Açougue Carne Nobre', 'Carnes selecionadas e frescas', 'Alimentação', '(11) 99999-1011', '5511999991011', 'pedidos@carnenobre.com', 'Mercado Municipal, Box 12', '/placeholder.svg?height=200&width=300', 4.7, 89, true, '2023-11-25'),
('Floricultura Jardim Secreto', 'Flores e plantas ornamentais', 'Decoração', '(11) 99999-1012', '5511999991012', 'flores@jardimscreto.com', 'Praça das Flores, 246 - Villa Branca', '/placeholder.svg?height=200&width=300', 4.8, 134, false, '2023-12-03'),
('Pizzaria Mama Mia', 'Pizzas artesanais no forno a lenha', 'Alimentação', '(11) 99999-1013', '5511999991013', 'pedidos@mamamia.com', 'Rua Italiana, 369 - Villa Branca', '/placeholder.svg?height=200&width=300', 4.9, 298, true, '2024-01-10'),
('Lavanderia Lava Bem', 'Serviços de lavanderia e passadoria', 'Serviços', '(11) 99999-1014', '5511999991014', 'contato@lavabem.com', 'Rua da Limpeza, 741 - Villa Branca', '/placeholder.svg?height=200&width=300', 4.3, 45, false, '2024-02-14'),
('Ótica Visão Clara', 'Óculos de grau e sol', 'Saúde', '(11) 99999-1015', '5511999991015', 'atendimento@visaoclara.com', 'Av. Principal, 963 - Villa Branca', '/placeholder.svg?height=200&width=300', 4.6, 112, true, '2024-03-20');

-- Insert sample statistics for current month (December 2024)
INSERT INTO store_statistics (store_id, month_year, views, whatsapp_clicks, phone_clicks, email_clicks, searches, favorites) 
SELECT 
  id,
  '2024-12',
  FLOOR(RANDOM() * 500 + 100)::INTEGER,
  FLOOR(RANDOM() * 150 + 20)::INTEGER,
  FLOOR(RANDOM() * 50 + 5)::INTEGER,
  FLOOR(RANDOM() * 30 + 2)::INTEGER,
  FLOOR(RANDOM() * 200 + 30)::INTEGER,
  FLOOR(RANDOM() * 80 + 10)::INTEGER
FROM stores;

-- Insert sample statistics for previous months
INSERT INTO store_statistics (store_id, month_year, views, whatsapp_clicks, phone_clicks, email_clicks, searches, favorites) 
SELECT 
  id,
  '2024-11',
  FLOOR(RANDOM() * 450 + 80)::INTEGER,
  FLOOR(RANDOM() * 130 + 15)::INTEGER,
  FLOOR(RANDOM() * 45 + 3)::INTEGER,
  FLOOR(RANDOM() * 25 + 1)::INTEGER,
  FLOOR(RANDOM() * 180 + 25)::INTEGER,
  FLOOR(RANDOM() * 70 + 8)::INTEGER
FROM stores;

-- Insert sample reviews
INSERT INTO store_reviews (store_id, user_name, rating, comment) VALUES 
((SELECT id FROM stores WHERE name = 'Padaria Villa Branca'), 'Maria Silva', 5, 'Pães sempre frescos e atendimento excelente!'),
((SELECT id FROM stores WHERE name = 'Padaria Villa Branca'), 'João Santos', 4, 'Boa qualidade, preços justos.'),
((SELECT id FROM stores WHERE name = 'Restaurante Sabor Caseiro'), 'Ana Costa', 5, 'Comida deliciosa, ambiente acolhedor!'),
((SELECT id FROM stores WHERE name = 'Farmácia Saúde Total'), 'Pedro Lima', 5, 'Sempre encontro o que preciso, funcionários atenciosos.'),
((SELECT id FROM stores WHERE name = 'Salão Beleza Pura'), 'Carla Oliveira', 4, 'Profissionais competentes, resultado sempre bom.'),
((SELECT id FROM stores WHERE name = 'Pet Shop Amigo Fiel'), 'Roberto Alves', 5, 'Meu cachorro adora! Produtos de qualidade.'),
((SELECT id FROM stores WHERE name = 'Pizzaria Mama Mia'), 'Lucia Ferreira', 5, 'Melhor pizza da região, massa perfeita!');
