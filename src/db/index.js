const { Pool } = require('pg');
require('dotenv').config();

let pool;

const init = async () => {
    if (pool) return;
    pool = new Pool({
        connectionString: process.env.DATABASE_URL,
        ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
    });

    // simple check
    await pool.query('SELECT 1');
    console.log('Connected to the database');

    // create users table if not exists
    const createTableSql = `
    CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username TEXT NOT NULL UNIQUE,
        email TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );`;

    await pool.query(createTableSql);
    console.log('Ensured users table exists');
};

const query = async (text, params) => {
    if (!pool) throw new Error('Database not initialized. Call init() first.');
    const res = await pool.query(text, params);
    return res;
};

module.exports = { init, query };