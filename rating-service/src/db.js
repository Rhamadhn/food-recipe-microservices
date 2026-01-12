const mysql = require('mysql2/promise');

const dbConfig = {
    host: process.env.DB_HOST || 'db_rating',
    user: process.env.DB_USER || 'user',
    password: process.env.DB_PASSWORD || 'password',
    database: process.env.DB_NAME || 'rating_db'
};

const pool = mysql.createPool(dbConfig);

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function initDb() {
    let connected = false;
    const tableQuery = `
        CREATE TABLE IF NOT EXISTS ratings (
            id INT AUTO_INCREMENT PRIMARY KEY,
            resep_id INT NOT NULL,
            rating INT NOT NULL,
            comment TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
    `;

    while (!connected) {
        try {
            console.log("Memeriksa koneksi database...");
            const connection = await pool.getConnection();
            await connection.query(tableQuery);
            console.log("Database & Table ready!");
            connection.release();
            connected = true; 
        } catch (err) {
            console.error("Database belum siap, mencoba lagi dalam 5 detik...", err.message);
            await delay(5000);
        }
    }
}

initDb();

module.exports = pool;