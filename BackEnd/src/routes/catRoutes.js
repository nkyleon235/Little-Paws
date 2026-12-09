const express = require("express");

const {
    getCats,
    getCatId,
} = require("../controllers/catController");

const router = express.Router();

// Endpoint de gatitos disponibles
router.get("/", getCats);

// Endpoint gatito por su ID
router.get("/:id", getCatId);

module.exports = router;