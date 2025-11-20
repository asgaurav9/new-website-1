const db = require('../db');

const create = async ({ username, email, password }) => {
    const sql = 'INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING *';
    const { rows } = await db.query(sql, [username, email, password]);
    return rows[0];
};

const findAll = async () => {
    const { rows } = await db.query('SELECT id, username, email, created_at FROM users ORDER BY id DESC');
    return rows;
};

const findByUsername = async (username) => {
    const { rows } = await db.query('SELECT * FROM users WHERE username = $1', [username]);
    return rows[0];
};

module.exports = { create, findAll, findByUsername };