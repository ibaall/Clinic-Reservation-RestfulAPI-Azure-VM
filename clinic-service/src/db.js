const mysql = require("mysql2/promise");

let pool;

async function connectDB() {
  try {
    pool = mysql.createPool({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      waitForConnections: true,
      connectionLimit: 10,
    });

    await pool.query("SELECT 1");
    console.log("Clinic DB connected");
  } catch (err) {
    console.error("Clinic DB not ready, retrying...");
    console.error(err.message);
    setTimeout(connectDB, 5000);
  }
}

connectDB();

module.exports = {
  query: (...args) => pool.query(...args),
};
