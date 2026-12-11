const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const catRoutes = require("./routes/catRoutes");
const favRoutes = require("./routes/favRoutes");

const app = express();

// Permitir comunicación con React
app.use(cors({
    origin: "http://localhost:5173",
}));

// Permitir recibir JSON
app.use(express.json());

// Endpoint para comprobar el backend
app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "OK",
        message: "LoginSystem API is running",
    });
});

// Rutas de autenticación
app.use("/api/auth", authRoutes);

// Rutas de gatitos
app.use("/api/cats", catRoutes);

// Rutas de favoritos
app.use("/api/favorites", favRoutes);

module.exports = app;