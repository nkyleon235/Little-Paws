const express = require("express");

const {
    getFav,
    addFav,
    removeFav
} = require("../controllers/favController");

const router = express.Router();

// Endpoint favoritos de usuario
router.get("/:userId", getFav);

// Enpoint agregar gatito a favoritos
router.post("/", addFav);

// Endpoint eliminar gatito de favoritos
router.delete("/:catId", removeFav);

module.exports = router;