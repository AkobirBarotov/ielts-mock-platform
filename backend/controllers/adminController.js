const Question = require('../models/Question');
const TestSession = require('../models/TestSession');

class AdminController {
  // Barcha savollarni olish
  static async getAllQuestions(req, res) {
    try {
      const questions = await Question.getAll();
      res.json({
        success: true,
        message: 'Savollar muvaffaqiyatli olindi',
        data: questions
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // ID bo'yicha savolni olish
  static async getQuestionById(req, res) {
    try {
      const { id } = req.params;
      const question = await Question.getById(id);
      
      if (!question) {
        return res.status(404).json({
          success: false,
          message: 'Savol topilmadi'
        });
      }

      res.json({
        success: true,
        message: 'Savol muvaffaqiyatli olindi',
        data: question
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Yangi savol yaratish
  static async createQuestion(req, res) {
    try {
      const questionData = req.body;
      
      // Validatsiya
      const requiredFields = ['question_text', 'option_a', 'option_b', 'option_c', 'option_d', 'correct_answer'];
      for (const field of requiredFields) {
        if (!questionData[field]) {
          return res.status(400).json({
            success: false,
            message: `${field} maydoni majburiy`
          });
        }
      }

      // To'g'ri javob validatsiyasi
      if (!['A', 'B', 'C', 'D'].includes(questionData.correct_answer)) {
        return res.status(400).json({
          success: false,
          message: 'To\'g\'ri javob A, B, C yoki D bo\'lishi kerak'
        });
      }

      const newQuestion = await Question.create(questionData);
      res.status(201).json({
        success: true,
        message: 'Savol muvaffaqiyatli yaratildi',
        data: newQuestion
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Savolni yangilash
  static async updateQuestion(req, res) {
    try {
      const { id } = req.params;
      const questionData = req.body;

      // Savol mavjudligini tekshirish
      const existingQuestion = await Question.getById(id);
      if (!existingQuestion) {
        return res.status(404).json({
          success: false,
          message: 'Savol topilmadi'
        });
      }

      // To'g'ri javob validatsiyasi
      if (questionData.correct_answer && !['A', 'B', 'C', 'D'].includes(questionData.correct_answer)) {
        return res.status(400).json({
          success: false,
          message: 'To\'g\'ri javob A, B, C yoki D bo\'lishi kerak'
        });
      }

      const updatedQuestion = await Question.update(id, questionData);
      res.json({
        success: true,
        message: 'Savol muvaffaqiyatli yangilandi',
        data: updatedQuestion
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Savolni o'chirish
  static async deleteQuestion(req, res) {
    try {
      const { id } = req.params;

      // Savol mavjudligini tekshirish
      const existingQuestion = await Question.getById(id);
      if (!existingQuestion) {
        return res.status(404).json({
          success: false,
          message: 'Savol topilmadi'
        });
      }

      await Question.delete(id);
      res.json({
        success: true,
        message: 'Savol muvaffaqiyatli o\'chirildi'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Test natijalarini ko'rish
  static async getTestResults(req, res) {
    try {
      const { limit = 50 } = req.query;
      const results = await TestSession.getAllResults(parseInt(limit));
      
      res.json({
        success: true,
        message: 'Test natijalari muvaffaqiyatli olindi',
        data: results
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Dashboard statistikasi
  static async getDashboardStats(req, res) {
    try {
      const totalQuestions = await Question.getCount();
      
      // Test statistikalari
      const testStatsQuery = `
        SELECT 
          COUNT(*) as total_tests,
          AVG(score_percentage) as average_score,
          MAX(score_percentage) as highest_score,
          MIN(score_percentage) as lowest_score
        FROM test_sessions 
        WHERE is_completed = true
      `;
      
      const pool = require('../config/database');
      const statsResult = await pool.query(testStatsQuery);
      const testStats = statsResult.rows[0];

      res.json({
        success: true,
        message: 'Dashboard statistikasi olindi',
        data: {
          totalQuestions,
          totalTests: parseInt(testStats.total_tests),
          averageScore: parseFloat(testStats.average_score) || 0,
          highestScore: parseFloat(testStats.highest_score) || 0,
          lowestScore: parseFloat(testStats.lowest_score) || 0
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = AdminController;