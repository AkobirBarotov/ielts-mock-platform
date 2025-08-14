-- IELTS Mock Test Database Schema

-- Questions jadvali
CREATE TABLE questions (
    id SERIAL PRIMARY KEY,
    question_text TEXT NOT NULL,
    option_a VARCHAR(255) NOT NULL,
    option_b VARCHAR(255) NOT NULL,
    option_c VARCHAR(255) NOT NULL,
    option_d VARCHAR(255) NOT NULL,
    correct_answer CHAR(1) NOT NULL CHECK (correct_answer IN ('A', 'B', 'C', 'D')),
    difficulty_level VARCHAR(20) DEFAULT 'medium',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Test sessions jadvali
CREATE TABLE test_sessions (
    id SERIAL PRIMARY KEY,
    session_id VARCHAR(100) UNIQUE NOT NULL,
    user_name VARCHAR(100),
    total_questions INTEGER NOT NULL,
    correct_answers INTEGER DEFAULT 0,
    score_percentage DECIMAL(5,2) DEFAULT 0,
    start_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    end_time TIMESTAMP,
    is_completed BOOLEAN DEFAULT FALSE
);

-- Test answers jadvali (har bir javob uchun)
CREATE TABLE test_answers (
    id SERIAL PRIMARY KEY,
    session_id VARCHAR(100) REFERENCES test_sessions(session_id),
    question_id INTEGER REFERENCES questions(id),
    user_answer CHAR(1),
    is_correct BOOLEAN,
    answered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_questions_difficulty ON questions(difficulty_level);
CREATE INDEX idx_test_sessions_completed ON test_sessions(is_completed);
CREATE INDEX idx_test_answers_session ON test_answers(session_id);
CREATE INDEX idx_test_answers_question ON test_answers(question_id);

-- Sample data
INSERT INTO questions (question_text, option_a, option_b, option_c, option_d, correct_answer, difficulty_level) VALUES
('What is the capital of the United Kingdom?', 'Manchester', 'Birmingham', 'London', 'Liverpool', 'C', 'easy'),
('Which planet is known as the Red Planet?', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'B', 'easy'),
('What is the largest ocean on Earth?', 'Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean', 'Pacific Ocean', 'D', 'medium'),
('Who wrote the play "Romeo and Juliet"?', 'Charles Dickens', 'William Shakespeare', 'Jane Austen', 'Mark Twain', 'B', 'medium'),
('What is the chemical symbol for gold?', 'Go', 'Gd', 'Au', 'Ag', 'C', 'medium'),
('In which year did World War II end?', '1944', '1945', '1946', '1947', 'B', 'medium'),
('What is the smallest country in the world?', 'Monaco', 'Nauru', 'Vatican City', 'San Marino', 'C', 'hard'),
('Which gas makes up approximately 78% of Earth''s atmosphere?', 'Oxygen', 'Carbon Dioxide', 'Nitrogen', 'Hydrogen', 'C', 'hard'),
('What is the currency of Japan?', 'Won', 'Yuan', 'Yen', 'Rupiah', 'C', 'easy'),
('Which continent has the most countries?', 'Asia', 'Europe', 'Africa', 'South America', 'C', 'medium'),
('What is the longest river in the world?', 'Amazon River', 'Nile River', 'Yangtze River', 'Mississippi River', 'B', 'medium'),
('In what year was the internet invented?', '1969', '1983', '1989', '1991', 'A', 'hard'),
('What is the hardest natural substance on Earth?', 'Gold', 'Iron', 'Diamond', 'Platinum', 'C', 'easy'),
('Which language has the most native speakers worldwide?', 'English', 'Spanish', 'Mandarin Chinese', 'Hindi', 'C', 'medium'),
('What is the largest mammal in the world?', 'African Elephant', 'Blue Whale', 'Giraffe', 'Hippopotamus', 'B', 'easy');