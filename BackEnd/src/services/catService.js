const pool = require("../config/database");

// Obtener todos los gatitos disponibles
const getAllCats = async () => {
    const query = `
        SELECT
            id,
            name,
            age,
            sex,
            breed,
            color,
            description,
            personality,
            image_url,
            status,
            created_at
        FROM cats
        WHERE status = 'AVAILABLE'
        ORDER BY id ASC
    `;

    const result = await pool.query(query);

    return result.rows;
};

// Obtener un gatito por su ID
const getCatById = async (id) => {
    const query = `
        SELECT
            id,
            name,
            age,
            sex,
            breed,
            color,
            description,
            personality,
            image_url,
            status,
            created_at
        FROM cats
        WHERE id = $1
    `;

    const result = await pool.query(query, [id]);

    return result.rows[0];
};

// Crear un gatito nuevo
const createCat = async (
    name,
    age,
    sex,
    breed,
    color,
    description,
    personality,
    image_url
) => {
    const query = `
        INSERT INTO cats (
            id,
            name,
            age,
            sex,
            breed,
            color,
            description,
            personality,
            image_url,
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        RETURNING *
    `;

    const result = await pool.query(query, [
        name, 
        age,
        sex,
        breed,
        color,
        description,
        personality,
        image_url
    ]);

    return result.rows[0];
};

module.exports = {
    getAllCats,
    getCatById,
    createCat,
};