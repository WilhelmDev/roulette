-- Tabla de participantes
CREATE TABLE participants (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  created_at TIMESTAMP DEFAULT now()
);

-- Tabla de resultados
CREATE TABLE roulette_results (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  participant_id UUID NOT NULL REFERENCES participants(id),
  prize_id INTEGER NOT NULL,
  prize_name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT now()
);

-- Índices para mejor performance
CREATE INDEX idx_results_participant ON roulette_results(participant_id);
CREATE INDEX idx_results_created ON roulette_results(created_at);
