const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Routes import
const authRoutes = require('./routes/auth');
const adminRoutes = require('./routes/admin');
const testRoutes = require('./routes/test');

// Middleware import
const { corsMiddleware, requestLogger, errorHandler } = require('./middleware/auth');

// Database connection test
const pool = require('./config/database');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(corsMiddleware);
app.use(requestLogger);

// Security headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  next();
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server ishlamoqda',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    uptime: process.uptime(),
    memory: process.memoryUsage()
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/test', testRoutes);

// Welcome route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'IELTS Mock Test API ga xush kelibsiz!',
    version: '1.0.0',
    endpoints: {
      auth: {
        login: 'POST /api/auth/login',
        verify: 'GET /api/auth/verify',
        changePassword: 'POST /api/auth/change-password'
      },
      admin: {
        questions: {
          getAll: 'GET /api/admin/questions',
          getById: 'GET /api/admin/questions/:id',
          create: 'POST /api/admin/questions',
          update: 'PUT /api/admin/questions/:id',
          delete: 'DELETE /api/admin/questions/:id'
        },
        dashboard: 'GET /api/admin/dashboard',
        testResults: 'GET /api/admin/test-results'
      },
      test: {
        start: 'POST /api/test/start',
        submit: 'POST /api/test/submit',
        result: 'GET /api/test/result/:sessionId',
        status: 'GET /api/test/status/:sessionId'
      }
    }
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint topilmadi',
    path: req.originalUrl
  });
});

// Error handling middleware
app.use(errorHandler);

// Database connection va server ishga tushirish
const startServer = async () => {
  try {
    // Database connection test
    await pool.query('SELECT NOW()');
    console.log('✅ Ma\'lumotlar bazasiga muvaffaqiyatli ulandi');
    
    // Server ishga tushirish
    app.listen(PORT, () => {
      console.log(`🚀 Server ${PORT} portida ishlamoqda`);
      console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log(`📖 API Documentation: http://localhost:${PORT}/`);
      console.log(`❤️  Health Check: http://localhost:${PORT}/health`);
      
      if (process.env.NODE_ENV === 'development') {
        console.log('\n📝 Test endpoints:');
        console.log(`   Admin Login: POST http://localhost:${PORT}/api/auth/login`);
        console.log(`   Start Test:  POST http://localhost:${PORT}/api/test/start`);
        console.log(`   Submit Test: POST http://localhost:${PORT}/api/test/submit`);
      }
    });
  } catch (error) {
    console.error('❌ Server ishga tushirishda xatolik:', error);
    process.exit(1);
  }
};

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('🛑 SIGTERM signal olindi, serverni yopish...');
  pool.end(() => {
    console.log('✅ Database connection yopildi');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('🛑 SIGINT signal olindi, serverni yopish...');
  pool.end(() => {
    console.log('✅ Database connection yopildi');
    process.exit(0);
  });
});

startServer();

module.exports = app;