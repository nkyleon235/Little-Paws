import { Heart } from 'lucide-react';

import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";

import { getCatId } from "../services/catApi";
import { getFav, addFav, removeFav } from "../services/favApi";

import '../css/pages/catprofile.css'

function CatProfile() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [cat, setCat]  = useState(null);
    const [loading, setLoading]  = useState(true);
    const [error, setError]  = useState("");
    const [isFav, setIsFav] = useState(false);
    const [favLoading, setFavLoading] = useState(false);

    useEffect(() => {
        const fetchCat = async () => {
            
            try {
                const data = await getCatId(id);
                setCat(data);

                const user = JSON.parse(localStorage.getItem("user"));

                if (user) {
                    const result = await getFav(user.id);

                    const favorite = result.favorites.some(
                        fav => fav.id === Number(id)
                    );

                    setIsFav(favorite);
                }

            } catch (error) {
                setError(error.message);

            } finally {
                setLoading(false);
            }
        };

        fetchCat();
    }, [id]);

    const handleFav = async () => {
        const user = JSON.parse(localStorage.getItem("user"));

        if (!user) {
            navigate("/login");
            return;
        }

        try {
            setFavLoading(true);

            if (isFav) {
                await removeFav(user.id, id);
                setIsFav(false);

            } else {
                await addFav(user.id, id);
                setIsFav(true);
            }

        } catch (error) {
            console.error("Favorite error:", error);

        } finally {
            setFavLoading(false);
        }
    };

    if (loading) {
        return <p>Cargando información del gatito...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    if (!cat) {
        return <p>No se enncontró el gatito</p>;
    }

    return (
        <div className="cat-profile-container">

            <button 
                className="back-button"
                onClick={() => navigate("/home")}
                aria-label="Regresar al inventario"
            >
                ←
            </button>

            <div className="cat-profile-card">

                <div className="cat-profile-img">
                    <img
                        src={cat.image_url}
                        alt={cat.name}
                    />

                    <button
                        className={`fav-button ${isFav ? "active" : ""}`}
                        aria-label={isFav ? "Quitar de favoritos" : "Agregar a favoritos"}
                        disabled={favLoading}
                        onClick={handleFav}
                    >
                        <Heart
                            fill={isFav ? "currentColor" : "none"}
                        />
                    </button>
                </div>

                <div className="cat-profile-info">
                    <h1>{cat.name}</h1>

                    <span className="cat-status">
                        {cat.status}
                    </span>

                    <div className="cat-details">
                        <p>
                            <strong>Edad: </strong>{cat.age} meses
                        </p>

                        <p>
                            <strong>Sexo: </strong>{cat.sex}
                        </p>

                        <p>
                            <strong>Raza: </strong>{cat.breed}
                        </p>

                        <p>
                            <strong>Color: </strong>{cat.color}
                        </p>

                        <p>
                            <strong>Personalidad:</strong>
                            <br/>
                            {cat.personality || "No especificada"}
                        </p>

                        <p>
                            <strong>Descripción:</strong>
                            <br/>
                            {cat.description || "Sin descripción"}
                        </p>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default CatProfile;