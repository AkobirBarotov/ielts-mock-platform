const express = require('express');
const router = express.Router();
const AdminController = require('../controllers/adminController');
const { authenticateAdmin } = require('../middleware/auth');

// Barcha admin routelar autentifikatsiya talab qiladi
router.use(authenticateAdmin);

// Questions CRUD
// @route   GET /api/admin/questions
// @desc    Get all questions
// @access  Private (Admin)
router.get('/questions', AdminController.getAllQuestions);

// @route   GET /api/admin/questions/:id
// @desc    Get question by ID
// @access  Private (Admin)
router.get('/questions/:id', AdminController.getQuestionById);

// @route   POST /api/admin/questions
// @desc    Create new question
// @access  Private (Admin)
router.post('/questions', AdminController.createQuestion);

// @route   PUT /api/admin/questions/:id
// @desc    Update question
// @access  Private (Admin)
router.put('/questions/:id', AdminController.updateQuestion);

// @route   DELETE /api/admin/questions/:id
// @desc    Delete question
// @access  Private (Admin)
router.delete('/questions/:id', AdminController.deleteQuestion);

// Test Results
// @route   GET /api/admin/test-results
// @desc    Get all test results
// @access  Private (Admin)
router.get('/test-results', AdminController.getTestResults);

// Dashboard Stats
// @route   GET /api/admin/dashboard
// @desc    Get dashboard statistics
// @access  Private (Admin)
router.get('/dashboard', AdminController.getDashboardStats);

module.exports = router;