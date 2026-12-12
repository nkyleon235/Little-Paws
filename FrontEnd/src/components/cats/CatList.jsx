import { useState, useEffect } from "react";
import { useNavigate } from "react-router";

import CatCard from "./CatCard";
import { getFav, addFav, removeFav } from "../../services/favApi";

function CatList({ cats }) {

    const navigate = useNavigate();

    const [favIds, setFavIds] = useState([]);
    const [favLoadId, setFavLoadId] = useState(null);

    // Consultar todos los favoritos del usuario
    useEffect(() => {
        const fetchFavs = async () => {

            try {
                const user = JSON.parse(localStorage.getItem("user"));

                if (!user) return;

                const result = await getFav(user.id)

                const ids = result.favorites.map(
                    fav => Number(fav.id)
                );

                setFavIds(ids);

            } catch (error) {
                console.error("Error checking favorite:", error)
            }
        };

        fetchFavs();
    }, []);

    // Agregar o quitar favorito
    const handleFav = async (catId) => {
        const user = JSON.parse(localStorage.getItem("user"));

        if (!user) {
            navigate("/login");
            return;
        }

        if (favLoadId !== null) return;

        try {
            setFavLoadId(catId);

            const isFav = favIds.includes(Number(catId));

            if (isFav) {
                await removeFav(user.id, catId);

                setFavIds(current =>
                    current.filter(id => id !== Number(catId))
                );

            } else {
                await addFav(user.id, catId);

                setFavIds(current => [
                    ...current,
                    Number(catId)
                ]);
            }
        } catch (error) {
            console.error("Favorite error:", error);

        } finally {
            setFavLoadId(null);
        }
    };

    return(
        <div className="cat-list">
            {cats.map(cat => (
                <CatCard 
                    key={cat.id} 
                    cat={cat} 
                    isFav={favIds.includes(Number(cat.id))}
                    onToggleFav={() => handleFav(cat.id)}
                    favLoading={favLoadId === cat.id}
                />
            ))}
        </div>
    );
}

export default CatList;