const pool = require("../db");

async function createUser(email, password) {

    const query = `
        INSERT INTO users (email, password)
        VALUES ($1, $2)
        RETURNING id,email,created_at
    `;

    const result = await pool.query(query, [email, password]);

    return result.rows[0];
}
async function findUserByEmail(email) {

    const query = `
        SELECT *
        FROM users
        WHERE email = $1
    `;

    const result = await pool.query(query, [email]);

    return result.rows[0];
}
async function findUserById(id) {

    const result = await pool.query(
        "SELECT id, email, created_at FROM users WHERE id = $1",
        [id]
    );

    return result.rows[0];
}
module.exports = {
    createUser,
    findUserByEmail,
    findUserById
};