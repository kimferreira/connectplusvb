-- Adicionar campos para melhor rastreamento de pagamentos
ALTER TABLE merchants ADD COLUMN IF NOT EXISTS last_payment_date DATE;
ALTER TABLE merchants ADD COLUMN IF NOT EXISTS payment_due_date DATE;
ALTER TABLE merchants ADD COLUMN IF NOT EXISTS months_without_payment INTEGER DEFAULT 0;
ALTER TABLE merchants ADD COLUMN IF NOT EXISTS plan_status VARCHAR(20) DEFAULT 'active';

-- Atualizar dados existentes
UPDATE merchants SET 
  last_payment_date = CASE 
    WHEN plan = 'basic' THEN NULL
    ELSE CURRENT_DATE - INTERVAL '1 month'
  END,
  payment_due_date = CASE 
    WHEN plan = 'basic' THEN NULL
    ELSE CURRENT_DATE + INTERVAL '1 month'
  END,
  months_without_payment = CASE 
    WHEN plan = 'basic' THEN 0
    WHEN name = 'Restaurante Villa' THEN 2
    WHEN name = 'Salão Beleza' THEN 1
    ELSE 0
  END,
  plan_status = CASE 
    WHEN plan = 'basic' THEN 'active'
    WHEN name = 'Restaurante Villa' THEN 'inactive'
    WHEN name = 'Salão Beleza' THEN 'pending'
    ELSE 'active'
  END;

-- Criar tabela para histórico de alertas
CREATE TABLE IF NOT EXISTS alert_history (
  id SERIAL PRIMARY KEY,
  merchant_id INTEGER REFERENCES merchants(id),
  merchant_name VARCHAR(255),
  alert_type VARCHAR(50),
  message TEXT,
  sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  months_without_payment INTEGER,
  status VARCHAR(20) DEFAULT 'sent'
);

-- Inserir alguns dados de exemplo no histórico
INSERT INTO alert_history (merchant_id, merchant_name, alert_type, message, sent_at, months_without_payment) VALUES
(3, 'Restaurante Villa', 'email', 'Seu plano está desabilitado devido ao atraso no pagamento...', CURRENT_TIMESTAMP - INTERVAL '2 days', 2),
(5, 'Salão Beleza', 'whatsapp', 'Olá! Seu plano no Connect Villa Branca está temporariamente desabilitado...', CURRENT_TIMESTAMP - INTERVAL '1 day', 1);
