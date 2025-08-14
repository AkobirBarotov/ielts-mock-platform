const express = require('express');
const router = express.Router();
const TestController = require('../controllers/testController');

// @route   POST /api/test/start
// @desc    Start a new test
// @access  Public
router.post('/start', TestController.startTest);

// @route   POST /api/test/submit
// @desc    Submit test answers and get results
// @access  Public
router.post('/submit', TestController.submitTest);

// @route   GET /api/test/result/:sessionId
// @desc    Get test result by session ID
// @access  Public
router.get('/result/:sessionId', TestController.getTestResult);

// @route   GET /api/test/status/:sessionId
// @desc    Check test status
// @access  Public
router.get('/status/:sessionId', TestController.checkTestStatus);

module.exports = router;