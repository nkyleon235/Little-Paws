const pool = require("../config/database");

// Favoritos del usuario
const getUserFav = async (userId) => {
    const query = `
        SELECT
            cats.*,
            favorites.created_at AS favorite_date
        FROM favorites
        JOIN cats
            ON favorites.cat_id = cats.id
        WHERE favorites.user_id = $1
        ORDER BY favorites.created_at DESC
    `;

    const result = await pool.query(query, [userId]);

    return result.rows;
};

// Agregar gatito a favoritos
const addUserFav = async (userId, catId) => {
    const query = `
        INSERT INTO favorites (
            user_id,
            cat_id
        )
        VALUES ($1, $2)
        RETURNING *
    `;

    const result = await pool.query(query, [
        userId,
        catId
    ]);

    return result.rows[0];
};

// Eliminar gatito de favoritos
const deleteUserFav = async (userId, catId) => {
    const query = `
        DELETE FROM favorites
        WHERE user_id = $1
        AND cat_id = $2
        RETURNING *
    `;

    const result = await pool.query(query, [
        userId,
        catId
    ]);

    return result.rows[0];
};

module.exports = {
    getUserFav,
    addUserFav,
    deleteUserFav
};