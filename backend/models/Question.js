const pool = require('../config/database');

class Question {
  // Barcha savollarni olish
  static async getAll() {
    try {
      const result = await pool.query(
        'SELECT * FROM questions ORDER BY created_at DESC'
      );
      return result.rows;
    } catch (error) {
      throw new Error('Savollarni olishda xatolik: ' + error.message);
    }
  }

  // ID bo'yicha savolni olish
  static async getById(id) {
    try {
      const result = await pool.query(
        'SELECT * FROM questions WHERE id = $1',
        [id]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error('Savolni olishda xatolik: ' + error.message);
    }
  }

  // Tasodifiy savollar olish (test uchun)
  static async getRandomQuestions(limit = 10) {
    try {
      const result = await pool.query(
        'SELECT * FROM questions ORDER BY RANDOM() LIMIT $1',
        [limit]
      );
      return result.rows;
    } catch (error) {
      throw new Error('Tasodifiy savollarni olishda xatolik: ' + error.message);
    }
  }

  // Yangi savol yaratish
  static async create(questionData) {
    const {
      question_text,
      option_a,
      option_b,
      option_c,
      option_d,
      correct_answer,
      difficulty_level = 'medium'
    } = questionData;

    try {
      const result = await pool.query(
        `INSERT INTO questions 
         (question_text, option_a, option_b, option_c, option_d, correct_answer, difficulty_level) 
         VALUES ($1, $2, $3, $4, $5, $6, $7) 
         RETURNING *`,
        [question_text, option_a, option_b, option_c, option_d, correct_answer, difficulty_level]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error('Savolni yaratishda xatolik: ' + error.message);
    }
  }

  // Savolni yangilash
  static async update(id, questionData) {
    const {
      question_text,
      option_a,
      option_b,
      option_c,
      option_d,
      correct_answer,
      difficulty_level
    } = questionData;

    try {
      const result = await pool.query(
        `UPDATE questions 
         SET question_text = $1, option_a = $2, option_b = $3, option_c = $4, 
             option_d = $5, correct_answer = $6, difficulty_level = $7, updated_at = CURRENT_TIMESTAMP
         WHERE id = $8 
         RETURNING *`,
        [question_text, option_a, option_b, option_c, option_d, correct_answer, difficulty_level, id]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error('Savolni yangilashda xatolik: ' + error.message);
    }
  }

  // Savolni o'chirish
  static async delete(id) {
    try {
      const result = await pool.query(
        'DELETE FROM questions WHERE id = $1 RETURNING *',
        [id]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error('Savolni o\'chirishda xatolik: ' + error.message);
    }
  }

  // Savollar sonini olish
  static async getCount() {
    try {
      const result = await pool.query('SELECT COUNT(*) FROM questions');
      return parseInt(result.rows[0].count);
    } catch (error) {
      throw new Error('Savollar sonini olishda xatolik: ' + error.message);
    }
  }
}

module.exports = Question;