const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/authController');
const { authenticateAdmin } = require('../middleware/auth');

// @route   POST /api/auth/login
// @desc    Admin login
// @access  Public
router.post('/login', AuthController.login);

// @route   GET /api/auth/verify
// @desc    Verify token
// @access  Private
router.get('/verify', authenticateAdmin, AuthController.verifyToken);

// @route   POST /api/auth/change-password
// @desc    Change admin password
// @access  Private
router.post('/change-password', authenticateAdmin, AuthController.changePassword);

module.exports = router;