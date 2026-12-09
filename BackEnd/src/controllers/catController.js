const {
    getAllCats,
    getCatById,
} = require("../services/catService");

const getCats = async (req, res) => {
    try {
        const cats = await getAllCats();

        // Obtener gatitos exitoso
        return res.status(200).json({
            message: "Cats successful",
            cats: cats,
        });

    } catch (error) {
        console.error("Get cats error:", error);

        return res.status(500).json({
            message: "Internal server error",
        });
    }
};

const getCatId = async (req, res) => {
    try {
        const { id } = req.params;

        const cat = await getCatById(id);

        // Comrpobar si el gatito existe
        if (!cat) {
            return res.status(400).json({
                message: "Cat not found",
            });
        }

        // Obtener gatito exitoso
        return res.status(200).json({
            message: "Cat successful",
            cat: cat,
        });

    } catch (error) {
        console.error("Get cat error:", error);

        return res.status(500).json({
            message: "Internal server error",
        });
    }
};

module.exports = {
    getCats,
    getCatId
};