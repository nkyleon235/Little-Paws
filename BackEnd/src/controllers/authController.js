const {
    createUser,
    findUserByEmail,
    validatePassword,
} = require("../services/authService");

const register = async (req, res) => {
    try {
        const { name, email, password} = req.body;

        // Validar campos obligatorios
        if (!name || !email || !password) {
            return res.status(400).json ({
                message: "Name, email and password are required",
            });
        }

        // Comprobar si el email ya existe
        const existingUser = await findUserByEmail(email);

        if (existingUser) {
            return res.status(409).json({
                message: "Email is already registered",
            });
        }

        // Encriptar contraseña
        const hashedPassword = await require("bcrypt").hash(password, 10);

        // Crear usuario
        const newUser = await createUser(
            name,
            email,
            hashedPassword
        );

        // Registro exitoso
        return res.status(201).json({
            message: "User registered successfully",
            user: newUser,
        });
    } catch (error) {
        console.error("Register error:", error);

        return res.status(500).json({
            message: "Internal server error",
        });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validar campos obligatorios
        if (!email || !password) {
            return res.status(400).json ({
                message: "Email and password are required",
            });
        }

        // Buscar usuario
        const user = await findUserByEmail(email);

        if (!user) {
            return res.status(401).json ({
                message: "Invalid email or password",
            });
        }

        // Validar contraseña
        const isValidPassword = await validatePassword (
            password,
            user.password
        );

        if (!isValidPassword) {
            return res.status(401).json ({
                message: "Invalid email or password",
            });
        }

        // Login exitoso
        return res.status(200).json({
            message: "Login successful",
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
            },
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            message: "Internal server error",
        });
    }
};

module.exports = {
    login,
    register
};