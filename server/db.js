import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

// Create a pool
export const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "krishisetu",
  port: Number(process.env.DB_PORT || 3306),
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Optional: helper to run queries safely
export async function query(sql, params = []) {
  try {
    const [rows] = await pool.execute(sql, params);
    return rows;
  } catch (err) {
    console.error("Database query error:", err.message);
    throw err;
  }
}

// Test DB connection on startup
(async () => {
  try {
    const conn = await pool.getConnection();
    console.log("✅ MySQL connected to", process.env.DB_NAME);
    conn.release();
  } catch (err) {
    console.error("❌ MySQL connection failed:", err.message);
  }
})();
