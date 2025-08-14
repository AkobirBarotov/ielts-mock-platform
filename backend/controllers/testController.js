const Question = require('../models/Question');
const TestSession = require('../models/TestSession');

class TestController {
  // Testni boshlash
  static async startTest(req, res) {
    try {
      const { user_name = 'Anonymous', question_count = 10 } = req.body;

      // Savollar sonini tekshirish
      const totalQuestions = await Question.getCount();
      if (totalQuestions < question_count) {
        return res.status(400).json({
          success: false,
          message: `Faqat ${totalQuestions} ta savol mavjud`
        });
      }

      // Test sessiyasini yaratish
      const session = await TestSession.create({
        user_name,
        total_questions: question_count
      });

      // Tasodifiy savollarni olish (to'g'ri javobsiz)
      const questions = await Question.getRandomQuestions(question_count);
      const questionsForUser = questions.map(q => ({
        id: q.id,
        question_text: q.question_text,
        option_a: q.option_a,
        option_b: q.option_b,
        option_c: q.option_c,
        option_d: q.option_d
        // correct_answer intentionally omitted
      }));

      res.json({
        success: true,
        message: 'Test muvaffaqiyatli boshlandi',
        data: {
          sessionId: session.session_id,
          questions: questionsForUser,
          totalQuestions: question_count,
          timeLimit: question_count * 60 // har bir savol uchun 1 daqiqa
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Javoblarni yuborish va natijani olish
  static async submitTest(req, res) {
    try {
      const { sessionId, answers } = req.body;

      // Validatsiya
      if (!sessionId || !answers || !Array.isArray(answers)) {
        return res.status(400).json({
          success: false,
          message: 'Session ID va javoblar majburiy'
        });
      }

      // Sessiyani tekshirish
      const session = await TestSession.getById(sessionId);
      if (!session) {
        return res.status(404).json({
          success: false,
          message: 'Test sessiyasi topilmadi'
        });
      }

      if (session.is_completed) {
        return res.status(400).json({
          success: false,
          message: 'Bu test allaqachon yakunlangan'
        });
      }

      // Javoblarni tekshirish va saqlash
      let correctCount = 0;
      const detailedResults = [];

      for (const answer of answers) {
        const { questionId, userAnswer } = answer;
        
        // Savolni olish
        const question = await Question.getById(questionId);
        if (!question) continue;

        const isCorrect = question.correct_answer === userAnswer;
        if (isCorrect) correctCount++;

        // Javobni saqlash
        await TestSession.saveAnswer(sessionId, questionId, userAnswer, isCorrect);

        detailedResults.push({
          questionId,
          questionText: question.question_text,
          userAnswer,
          correctAnswer: question.correct_answer,
          isCorrect,
          options: {
            A: question.option_a,
            B: question.option_b,
            C: question.option_c,
            D: question.option_d
          }
        });
      }

      // Testni yakunlash
      const completedSession = await TestSession.completeTest(sessionId);

      res.json({
        success: true,
        message: 'Test muvaffaqiyatli yakunlandi',
        data: {
          sessionId,
          totalQuestions: answers.length,
          correctAnswers: correctCount,
          scorePercentage: parseFloat(completedSession.score_percentage),
          detailedResults,
          completedAt: completedSession.end_time
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Test natijasini ko'rish
  static async getTestResult(req, res) {
    try {
      const { sessionId } = req.params;

      const session = await TestSession.getById(sessionId);
      if (!session) {
        return res.status(404).json({
          success: false,
          message: 'Test sessiyasi topilmadi'
        });
      }

      if (!session.is_completed) {
        return res.status(400).json({
          success: false,
          message: 'Test hali yakunlanmagan'
        });
      }

      // Batafsil javoblarni olish
      const answers = await TestSession.getSessionAnswers(sessionId);

      res.json({
        success: true,
        message: 'Test natijasi olindi',
        data: {
          session,
          answers
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Test holatini tekshirish
  static async checkTestStatus(req, res) {
    try {
      const { sessionId } = req.params;

      const session = await TestSession.getById(sessionId);
      if (!session) {
        return res.status(404).json({
          success: false,
          message: 'Test sessiyasi topilmadi'
        });
      }

      res.json({
        success: true,
        message: 'Test holati olindi',
        data: {
          sessionId: session.session_id,
          isCompleted: session.is_completed,
          startTime: session.start_time,
          endTime: session.end_time,
          totalQuestions: session.total_questions,
          scorePercentage: session.score_percentage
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

module.exports = TestController;