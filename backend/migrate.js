require('dotenv').config();
const mysql = require('mysql2/promise');

const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    multipleStatements: true
};

async function migrate() {
    console.log('Starting migration...');
    try {
        // Connect to MySQL server (without selecting DB yet)
        const connection = await mysql.createConnection({
            host: dbConfig.host,
            user: dbConfig.user,
            password: dbConfig.password
        });

        console.log('Connected to MySQL server.');

        // Create Database
        await connection.query(`CREATE DATABASE IF NOT EXISTS password_game_db`);
        console.log('Database "password_game_db" created/verified.');

        // Use Database
        await connection.query(`USE password_game_db`);

        // Create Table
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
        console.log('Table "attempts" created/verified.');

        console.log('Migration completed successfully!');
        await connection.end();
        process.exit(0);
    } catch (err) {
        console.error('Migration failed:', err.message);
        process.exit(1);
    }
}

migrate();
