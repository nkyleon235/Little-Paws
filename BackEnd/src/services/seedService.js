const pool = require("../config/database");
const bcrypt = require("bcrypt");

const createDemoUser = async () => {
    const email = "demo@gmail.com";
    const password = "Demo1234!";

    const existingUser = await pool.query(
        "SELECT id FROM users WHERE email = $1",
        [email]
    )

    if (existingUser.rows.length > 0) {
        console.log("Demo user already exists");
        return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await pool.query (
        `INSERT INTO users (name, email, password)
        VALUES ($1, $2, $3)`,
        ["Demo User", email, hashedPassword]
    );

    console.log("Demo user created succesfully");
};

module.exports = createDemoUser;