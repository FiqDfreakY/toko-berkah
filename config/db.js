const mysql = require('mysql2/promise');

// Konfigurasi koneksi MySQL (default XAMPP/Laragon: user root, password kosong)
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'toko_berkah_db',
  waitForConnections: true,
  connectionLimit: 10,
  dateStrings: true
});

module.exports = pool;