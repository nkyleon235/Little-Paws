const express = require("express");

const {
    getCats,
    getCatId,
    createNewCat,
    updateExistCat,
    removeCat
} = require("../controllers/catController");

const { updateCat } = require("../services/catService");

const router = express.Router();

// Endpoint de gatitos disponibles
router.get("/", getCats);

// Endpoint gatito por su ID
router.get("/:id", getCatId);

// Endpoint nuevo gatito
router.post("/", createNewCat);

// Endpoint actualizar gatito
router.put("/:id", updateExistCat);

// Endpoint eliminar gatito
router.delete("/:id", removeCat);

module.exports = router;