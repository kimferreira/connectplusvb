-- Inserir dados de exemplo para usuários
INSERT INTO users (name, email, phone, password_hash, address) VALUES
('Pedro Almeida', 'pedro@email.com', '(12) 99999-0001', '$2a$12$example_hash_1', 'Rua das Flores, 100 - Vila Branca, Jacareí-SP'),
('Fernanda Lima', 'fernanda@email.com', '(12) 99999-0002', '$2a$12$example_hash_2', 'Av. Principal, 200 - Vila Branca, Jacareí-SP'),
('Roberto Santos', 'roberto@email.com', '(12) 99999-0003', '$2a$12$example_hash_3', 'Rua do Comércio, 300 - Vila Branca, Jacareí-SP');

-- Inserir dados de exemplo para lojistas
INSERT INTO merchants (
  owner_name, store_name, cnpj, email, phone, whatsapp, password_hash,
  category, plan, status, payment_status,
  cep, street, number, complement, neighborhood, city, state,
  description, business_hours, monthly_revenue, last_payment
) VALUES
(
  'João Silva', 'Padaria Central', '12.345.678/0001-90', 'joao@padariacentral.com', 
  '(12) 3456-7890', '(12) 99999-1001', '$2a$12$example_hash_merchant_1',
  'Padaria', 'gold', 'active', 'paid',
  '12301-000', 'Rua das Flores', '123', '', 'Vila Branca', 'Jacareí', 'SP',
  'Tradição em pães artesanais e doces caseiros há mais de 20 anos no bairro Vila Branca.',
  '{"Segunda a Sexta": "06:00 - 22:00", "Sábado": "06:00 - 20:00", "Domingo": "07:00 - 18:00"}',
  2500.00, '2024-12-01'
),
(
  'Maria Santos', 'Farmácia Saúde', '23.456.789/0001-01', 'maria@farmaciasaude.com',
  '(12) 3456-7891', '(12) 99999-1002', '$2a$12$example_hash_merchant_2',
  'Farmácia', 'silver', 'active', 'paid',
  '12302-000', 'Av. Principal', '456', 'Loja 1', 'Vila Branca', 'Jacareí', 'SP',
  'Farmácia completa com atendimento 24 horas e delivery gratuito.',
  '{"Segunda a Domingo": "24 horas"}',
  1200.00, '2024-12-01'
),
(
  'Carlos Oliveira', 'Restaurante Villa Gourmet', '34.567.890/0001-12', 'carlos@villa.com',
  '(12) 3456-7892', '(12) 99999-1003', '$2a$12$example_hash_merchant_3',
  'Restaurante', 'gold', 'inactive', 'overdue',
  '12303-000', 'Rua das Palmeiras', '789', '', 'Vila Branca', 'Jacareí', 'SP',
  'Culinária italiana autêntica com ingredientes frescos e ambiente acolhedor.',
  '{"Segunda a Sábado": "11:00 - 23:00", "Domingo": "11:00 - 22:00"}',
  0, '2024-10-01'
),
(
  'Ana Costa', 'Academia Fitness Pro', '45.678.901/0001-23', 'ana@fitness.com',
  '(12) 3456-7893', '(12) 99999-1004', '$2a$12$example_hash_merchant_4',
  'Academia', 'basic', 'active', 'paid',
  '12304-000', 'Rua do Esporte', '321', '', 'Vila Branca', 'Jacareí', 'SP',
  'Equipamentos modernos, personal trainers qualificados e aulas em grupo.',
  '{"Segunda a Sexta": "05:00 - 23:00", "Sábado": "06:00 - 20:00", "Domingo": "08:00 - 18:00"}',
  0, 'Gratuito'
),
(
  'Lucia Ferreira', 'Salão Beleza & Estilo', '56.789.012/0001-34', 'lucia@beleza.com',
  '(12) 3456-7894', '(12) 99999-1005', '$2a$12$example_hash_merchant_5',
  'Salão de Beleza', 'silver', 'active', 'pending',
  '12305-000', 'Rua da Moda', '567', 'Sala 2', 'Vila Branca', 'Jacareí', 'SP',
  'Salão completo com serviços de cabelo, manicure, pedicure e estética facial.',
  '{"Segunda a Sexta": "08:00 - 19:00", "Sábado": "08:00 - 17:00"}',
  900.00, '2024-11-15'
);

-- Atualizar timestamps
UPDATE users SET updated_at = NOW();
UPDATE merchants SET updated_at = NOW();
