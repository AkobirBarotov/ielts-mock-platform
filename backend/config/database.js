const { Pool } = require('pg');
require('dotenv').config();

// PostgreSQL connection pool
const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  max: 20, // maximum number of clients in the pool
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

// Test database connection
pool.on('connect', () => {
  console.log('✅ Ma\'lumotlar bazasiga ulanish muvaffaqiyatli');
});

pool.on('error', (err) => {
  console.error('❌ Ma\'lumotlar bazasi xatosi:', err);
  process.exit(-1);
});

module.exports = pool;