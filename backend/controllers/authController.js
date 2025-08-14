const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
require('dotenv').config();

class AuthController {
  // Admin login
  static async login(req, res) {
    try {
      const { username, password } = req.body;

      // Oddiy admin autentifikatsiya (real loyihada database'dan tekshiriladi)
      if (username !== process.env.ADMIN_USERNAME || password !== process.env.ADMIN_PASSWORD) {
        return res.status(401).json({
          success: false,
          message: 'Noto\'g\'ri login yoki parol'
        });
      }

      // JWT token yaratish
      const token = jwt.sign(
        { 
          id: 1, 
          username: process.env.ADMIN_USERNAME,
          role: 'admin' 
        },
        process.env.JWT_SECRET,
        { expiresIn: '24h' }
      );

      res.json({
        success: true,
        message: 'Muvaffaqiyatli kirildi',
        data: {
          token,
          user: {
            username: process.env.ADMIN_USERNAME,
            role: 'admin'
          }
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Server xatosi: ' + error.message
      });
    }
  }

  // Token tekshirish
  static async verifyToken(req, res) {
    try {
      res.json({
        success: true,
        message: 'Token haqiqiy',
        data: {
          user: req.admin
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Server xatosi: ' + error.message
      });
    }
  }

  // Parolni o'zgartirish (bonus)
  static async changePassword(req, res) {
    try {
      const { currentPassword, newPassword } = req.body;

      if (currentPassword !== process.env.ADMIN_PASSWORD) {
        return res.status(400).json({
          success: false,
          message: 'Joriy parol noto\'g\'ri'
        });
      }

      // Real loyihada parolni database'da yangilash kerak
      res.json({
        success: true,
        message: 'Parol muvaffaqiyatli o\'zgartirildi'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Server xatosi: ' + error.message
      });
    }
  }
}

module.exports = AuthController;