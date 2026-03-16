import mysql from 'mysql2/promise'

const dbConfig = {
  host: 'localhost',
  port: 3306,
  user: 'root',
  password: '',       // blank kung default sa XAMPP
  database: 'bsit-22',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
}

const pool = mysql.createPool(dbConfig)

// ✅ Export default ang pool
export default pool
