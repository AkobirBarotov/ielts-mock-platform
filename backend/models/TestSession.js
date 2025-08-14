const pool = require('../config/database');
const crypto = require('crypto');

// UUID generator function (Node.js built-in)
const generateUUID = () => {
  return crypto.randomUUID();
};

class TestSession {
  // Yangi test sessiyasini yaratish
  static async create(userData = {}) {
    const sessionId = generateUUID();
    const { user_name = 'Anonymous', total_questions = 10 } = userData;

    try {
      const result = await pool.query(
        `INSERT INTO test_sessions (session_id, user_name, total_questions) 
         VALUES ($1, $2, $3) 
         RETURNING *`,
        [sessionId, user_name, total_questions]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error('Test sessiyasini yaratishda xatolik: ' + error.message);
    }
  }

  // Sessiyani ID bo'yicha olish
  static async getById(sessionId) {
    try {
      const result = await pool.query(
        'SELECT * FROM test_sessions WHERE session_id = $1',
        [sessionId]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error('Test sessiyasini olishda xatolik: ' + error.message);
    }
  }

  // Javobni saqlash
  static async saveAnswer(sessionId, questionId, userAnswer, isCorrect) {
    try {
      const result = await pool.query(
        `INSERT INTO test_answers (session_id, question_id, user_answer, is_correct) 
         VALUES ($1, $2, $3, $4) 
         RETURNING *`,
        [sessionId, questionId, userAnswer, isCorrect]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error('Javobni saqlashda xatolik: ' + error.message);
    }
  }

  // Testni yakunlash va natijani hisoblash
  static async completeTest(sessionId) {
    const client = await pool.connect();
    
    try {
      await client.query('BEGIN');

      // To'g'ri javoblar sonini hisoblash
      const answersResult = await client.query(
        `SELECT 
           COUNT(*) as total_answered,
           COUNT(*) FILTER (WHERE is_correct = true) as correct_count
         FROM test_answers 
         WHERE session_id = $1`,
        [sessionId]
      );

      const { total_answered, correct_count } = answersResult.rows[0];
      const scorePercentage = total_answered > 0 ? (correct_count / total_answered * 100).toFixed(2) : 0;

      // Test sessiyasini yangilash
      const updateResult = await client.query(
        `UPDATE test_sessions 
         SET correct_answers = $1, score_percentage = $2, end_time = CURRENT_TIMESTAMP, is_completed = true
         WHERE session_id = $3 
         RETURNING *`,
        [correct_count, scorePercentage, sessionId]
      );

      await client.query('COMMIT');
      return updateResult.rows[0];
    } catch (error) {
      await client.query('ROLLBACK');
      throw new Error('Testni yakunlashda xatolik: ' + error.message);
    } finally {
      client.release();
    }
  }

  // Sessiya javoblarini olish
  static async getSessionAnswers(sessionId) {
    try {
      const result = await pool.query(
        `SELECT ta.*, q.question_text, q.correct_answer, q.option_a, q.option_b, q.option_c, q.option_d
         FROM test_answers ta
         JOIN questions q ON ta.question_id = q.id
         WHERE ta.session_id = $1
         ORDER BY ta.answered_at`,
        [sessionId]
      );
      return result.rows;
    } catch (error) {
      throw new Error('Sessiya javoblarini olishda xatolik: ' + error.message);
    }
  }

  // Barcha test natijalarini olish (admin uchun)
  static async getAllResults(limit = 50) {
    try {
      const result = await pool.query(
        `SELECT * FROM test_sessions 
         WHERE is_completed = true 
         ORDER BY end_time DESC 
         LIMIT $1`,
        [limit]
      );
      return result.rows;
    } catch (error) {
      throw new Error('Test natijalarini olishda xatolik: ' + error.message);
    }
  }
}

module.exports = TestSession;