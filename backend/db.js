require('dotenv').config();
const mysql = require('mysql2/promise');

const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    multipleStatements: true
};

async function initializeDatabase() {
    try {
        // 1. Connect without database selected to create it if needed
        const connection = await mysql.createConnection(dbConfig);

        await connection.query(`CREATE DATABASE IF NOT EXISTS password_game_db`);
        console.log('Database "password_game_db" checked/created.');

        await connection.query(`USE password_game_db`);

        // 2. Create table
        const createTableQuery = `
            CREATE TABLE IF NOT EXISTS attempts (
                id INT AUTO_INCREMENT PRIMARY KEY,
                username VARCHAR(255) NOT NULL,
                password_attempt VARCHAR(255) NOT NULL,
                is_secure BOOLEAN DEFAULT FALSE,
                issues TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `;
        await connection.query(createTableQuery);
        console.log('Table "attempts" checked/created.');

        await connection.end();
    } catch (err) {
        console.error('Error initializing database:', err);
    }
}

// Create a pool for the application to use
const pool = mysql.createPool({
    ...dbConfig,
    database: 'password_game_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = { pool, initializeDatabase };
