import { CalendarDays, ArrowLeft } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";

import Navbar from "../components/Navbar";
import CatCard from "../components/cats/CatCard"

import { getFav, removeFav } from "../services/favApi";

import '../css/pages/profile.css'

function Profile() {

    const navigate = useNavigate()

    const [user, setUser] = useState(null)
    const [favs, setFavs] = useState([]);
    
    const [searchTerm, setSearchTerm] = useState('')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [favLoadId, setFavLoadId] = useState(null)
    
    // Obtener usuario y favoritos
    useEffect(() => {
        const fetchProfile = async () => {
            
            try {
                const storedUser = JSON.parse(
                    localStorage.getItem('user')
                )

                if (!storedUser) {
                    navigate('/login')
                    return
                }

                setUser(storedUser)

                const data = await getFav(storedUser.id)

                setFavs(data.favorites);

            } catch (error) {
                console.error("Profile error:", error)
                setError(error.message);

            } finally {
                setLoading(false);
            }
        }

        fetchProfile();
    }, [navigate]);

    // Eliminar favoriot
    const handleRemoveFav = async (catId) => {

        if (favLoadId !== null) return

        try {
            setFavLoadId(catId)

            await removeFav(user.id, catId)

            setFavs(current =>
                current.filter(
                    fav => Number(fav.id) !== Number(catId)
                )
            )

        } catch (error) {
            console.error('Remove favorite error:', error)
            setError('No se pudo eliminar el favorito.')

        } finally {
            setFavLoadId(null)
        }
    }

    // Formatear fecha
    const formatDate = (date) => {

        if (!date) return 'Fecha no disponible'

        return new Date(date).toLocaleDateString('es-CR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        })
    }

    // Filtrar favoritos por nombre
    const filteredFavorites = favs.filter(cat =>
        cat.name.toLowerCase().includes(
            searchTerm.toLowerCase().trim()
        )
    )

    return(
        <div className="profile-page">

            <button
                className="arrow-button"
                onClick={() => navigate("/home")}
                aria-label="Regresar al inventario"
            >
                ←
            </button>

            <Navbar
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
            />

            <main className="profile-content">
                {!loading && user && (
                    <>
                        <section className="profile-header">
                            <div className="profile-info">
                                <h1>Mi perfil</h1>
                                <h2>{user.name}</h2>
                                <p>{user.email}</p>
                            </div>

                            <div className="profile-counter">
                                <span>{favs.length}</span>
                                <p>Gatitos favoritos</p>
                            </div>
                        </section>

                        <section className="profile-favs">
                            <h2>Mis gatitos favoritos</h2>

                            {error && (
                                <p className="profile-error">
                                    {error}
                                </p>
                            )}

                            {favs.length === 0 && (
                                <p className="empty-favs">
                                    Todavía no tienes gatitos favoritos.
                                </p>
                            )}

                            {favs.length > 0 &&
                                filteredFavorites.length === 0 && (
                                    <p className="empty-favs">
                                        No se encontraron gatitos.
                                    </p>
                                )
                            }

                            <div className="cat-list">
                                {filteredFavorites.map(cat => (

                                    <div
                                        className="fav-card-item"
                                        key={cat.id}
                                    >
                                        <CatCard
                                            cat={cat}
                                            isFav={true}
                                            onToggleFav={() =>
                                                handleRemoveFav(cat.id)
                                            }
                                            favLoading={favLoadId === cat.id}
                                        />

                                        <div className="fav-date">
                                            <CalendarDays size={15}/>
                                            <span>En favoritos desde el {formatDate(cat.favorite_date)}
                                            </span>
                                        </div>
                                    </div>

                                ))}
                            </div>
                        </section>
                    </>
                )}

                {loading && (
                    <p>Cargando tu perfil...</p>
                )}

                {!loading && error && !user && (
                    <p className="profile-error">{error}</p>
                )}
            </main>
        </div>
    )
}

export default Profile