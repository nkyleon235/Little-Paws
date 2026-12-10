const {
    getAllCats,
    getCatById,
    createCat,
    updateCat,
    deleteCat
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

        // Comprobar si el gatito existe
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

const createNewCat = async (req, res) => {
    try {
        const {
            name,
            age,
            sex,
            breed,
            color,
            description,
            personality,
            image_url
        } = req.body;

        // Validar campos obligatorios
        if (
            !name ||
            age === undefined ||
            age === null ||
            !sex ||
            !breed ||
            !color
        ) {
            return res.status(400).json({
                message: "Name, age, sex, breed and color are requires",
            });
        }

        // Validar edad
        if (!Number.isInteger(Number(age)) || Number(age) <0) {
            return res.status(400).json({
                message: "Age must be a non-negative integer",
            });
        }

        // Crear gatito
        const newCat = await createCat(
            name,
            Number(age),
            sex,
            breed,
            color,
            description || null,
            personality || null,
            image_url || null
        );

        // Gatito creado
        return res.status(201).json({
            message: "Cat created",
            cat: newCat,
        });

    } catch (error) {
        console.error("Create cat error:", error);

        return res.status(500).json({
            message: "Internal server error",
        });
    } 
};

const updateExistCat = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            name,
            age,
            sex,
            breed,
            color,
            description,
            personality,
            image_url,
            status
        } = req.body;

        // Validar campos obligatorios
        if (
            !name ||
            age === undefined ||
            age === null ||
            !sex ||
            !breed ||
            !color,
            !status
        ) {
            return res.status(400).json({
                message: "Name, age, sex, breed, color, status are requires",
            });
        }

        // Validar edad
        if (!Number.isInteger(Number(age)) || Number(age) <0) {
            return res.status(400).json({
                message: "Age must be a non-negative integer",
            });
        }

        // Actualizar gatito
        const updatedCat = await updateCat(
            id,
            name,
            Number(age),
            sex,
            breed,
            color,
            description || null,
            personality || null,
            image_url || null,
            status
        );

        // Comprobar si el gatito existe
        if (!updatedCat) {
            return res.status(404).json({
                message: "Cat not found",
            });
        }

        // Gatito actualizado exitosamente
        return res.status(200).json({
            message: "Cat update successful",
            cat: updatedCat,
        });

    } catch (error) {
        console.error("Update cat error:", error);

        return res.status(500).json({
            message: "Internal server error",
        });
    }
};

const removeCat = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedCat = await deleteCat(id);

        if(!deletedCat) {
            return res.status(404).json({
                message: "Cat not found"
            });
        }

        return res.status(200).json({
            message: "Cat deleted successfully",
            cat: deletedCat
        });

    } catch (error) {
        console.error("Delete cat error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

module.exports = {
    getCats,
    getCatId,
    createNewCat,
    updateExistCat,
    removeCat
};