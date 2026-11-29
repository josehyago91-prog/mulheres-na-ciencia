-- Modelo relacional de referência para futura integração com banco de dados

CREATE TABLE questions (
  id VARCHAR(50) PRIMARY KEY,
  scientist_slug VARCHAR(50) NOT NULL, -- 'ada', 'niede', 'tu', 'marie'
  prompt TEXT NOT NULL,
  options_json TEXT NOT NULL,
  correct_answer TEXT NOT NULL
);

CREATE TABLE quiz_attempts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  quiz_slug VARCHAR(50) NOT NULL,
  score INTEGER NOT NULL,
  total INTEGER NOT NULL,
  answers_json TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
