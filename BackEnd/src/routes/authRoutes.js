const express = require("express");

const {
    login,
    register
} = require("../controllers/authController");

const router = express.Router();

// Endpoint de Registro
router.post("/register", register);

// Endpoint de Login
router.post("/login", login);

module.exports = router;