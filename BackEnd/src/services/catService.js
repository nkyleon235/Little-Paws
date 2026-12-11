const { query } = require("../app");
const pool = require("../config/database");
const { query } = require("../app");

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
            name,
            age,
            sex,
            breed,
            color,
            description,
            personality,
            image_url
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

// Actualizar un gatito
const updateCat = async (
    id,
    name,
    age,
    sex,
    breed,
    color,
    description,
    personality,
    image_url,
    status
) => {
    const query = `
        UPDATE cats
        SET
            name = $1,
            age = $2,
            sex = $3,
            breed = $4,
            color = $5,
            description = $6,
            personality = $7,
            image_url = $8,
            status = $9
        WHERE id = $10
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
        image_url,
        status,
        id
    ]);

    return result.rows[0];
};

// Eliminar un gatito
const deleteCat = async (id) => {
    const query = `
        DELETE FROM cats
        WHERE id = $1
        RETURNING *
    `;

    const result = await pool.query(query, [id]);

    return result.rows[0];
};

module.exports = {
    getAllCats,
    getCatById,
    createCat,
    updateCat,
    deleteCat
};