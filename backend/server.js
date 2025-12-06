const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { pool, initializeDatabase } = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// Initialize DB on start
initializeDatabase();

// Helper to check password strength (Backend validation)
function checkPasswordStrength(password) {
    const minLength = 12;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /[0-9]/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    const issues = [];
    if (password.length < minLength) issues.push('Less than 12 characters');
    if (!hasUpperCase) issues.push('Missing uppercase letter');
    if (!hasLowerCase) issues.push('Missing lowercase letter');
    if (!hasNumbers) issues.push('Missing number');
    if (!hasSpecialChar) issues.push('Missing special character');

    return {
        isSecure: issues.length === 0,
        issues: issues
    };
}

// API: Check Password and Save Result
app.post('/api/check', async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ error: 'Username and password are required' });
    }

    const { isSecure, issues } = checkPasswordStrength(password);

    try {
        const [result] = await pool.query(
            'INSERT INTO attempts (username, password_attempt, is_secure, issues) VALUES (?, ?, ?, ?)',
            [username, password, isSecure, JSON.stringify(issues)]
        );

        res.json({
            success: true,
            id: result.insertId,
            username,
            isSecure,
            issues
        });
    } catch (err) {
        console.error('Database error:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// API: Get Recent Results (Optional/For displaying history)
app.get('/api/results', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM attempts ORDER BY created_at DESC LIMIT 10');
        res.json(rows);
    } catch (err) {
        console.error('Database error:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
