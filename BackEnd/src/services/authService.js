const pool = require("../config/database");
const bcrypt = require("bcrypt");

// Crear usuario
const createUser = async (name, email, hashedPassword) => {
    const query = `
        INSERT INTO users (name, email, password)
        VALUES ($1, $2, $3)
        RETURNING id, name, email, role
    `;

    const result = await pool.query(query, [
        name,
        email,
        hashedPassword
    ]);

    return result.rows[0];
};

// Buscar usuario por email
const findUserByEmail = async (email) => {
    const query = `
        SELECT id, name, email, password
        FROM users 
        WHERE email = $1   
    `;
    
    const result = await pool.query(query, [email]);

    return result.rows[0];
};

// Comparar contraseña con hash
const validatePassword = async (password, hashedPassword) => {
    return bcrypt.compare(password, hashedPassword);
};

module.exports = {
    createUser,
    findUserByEmail,
    validatePassword
};