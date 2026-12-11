const {
    getUserFav,
    addUserFav,
    deleteUserFav
} = require("../services/favService");

const getFav = async (req, res) => {
    try {
        const { userId } = req.params;

        const favorites = await getUserFav(userId);

        return res.status(200).json({
            message: "Favorites retrieved successfully",
            favorites: favorites
        });

    } catch (error) {
        console.error("Get favorites error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

const addFav = async (req, res) => {
    try {
        const { userId, catId } = req.body;

        if (!userId || !catId) {
            return res.status(400).json({
                message: "user ID and Cat ID are requires"
            });
        }

        const favorite = await addUserFav(userId, catId);

        return res.status(201).json({
            message: "Favorite added successfully",
            favorite: favorite
        });

    } catch (error) {
        console.error("Add favorite error:", error);

        if (error.code === "23505") {
            return res.status(409).json({
                message: "Cat is already in favorites"
            });
        }

        if (error.code === "23503") {
            return res.status(404).json({
                message: "User or cat not found"
            });
        }

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

const removeFav = async (req, res) => {
    try {
        const { catId } = req.params;
        const { userId } = req.body;

        if(!userId || !catId) {
            return res.status(400).json({
                message: "User ID and Cat ID are required"
            });
        }

        const favorite = await deleteUserFav(userId, catId);

        if (!favorite) {
            return res.status(404).json({
                message: "Favorite not found"
            });
        }

        return res.status(200).json({
            message: "Favorite removed successfully",
            favorite: favorite
        });
    
    } catch (error) {
        console.error ("Delete favorite error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

module.exports = {
    getFav,
    addFav,
    removeFav
};