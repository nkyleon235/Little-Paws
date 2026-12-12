import { Heart } from 'lucide-react'

import { useNavigate } from 'react-router'

import '../../css/components/catcard.css'
import '../../css/components/catlist.css'

function CatCard({ cat, isFav, onToggleFav, favLoading }) {

    const navigate = useNavigate()

    return (
        <section className='cat-card'>
            <div className='catcard-img'>
                <img 
                    src={cat.image_url} 
                    alt={cat.name}
                />

                <button 
                    className={`fav-button ${isFav ? 'active' : ''}`}
                    aria-label={isFav ? 'Quitar de favoritos' : 'Agregar a favoritos'}
                    disabled={favLoading}
                    onClick={onToggleFav}
                >
                    <Heart
                        fill={isFav ? 'currentColor' : 'none'}
                    />
                </button>
            </div>

            <div className='catcard-content'>
                <h2>{cat.name}</h2>

                <div className='catcard-info'>
                    <span>{cat.age} meses</span>
                    <span>{cat.sex}</span>
                    <span>{cat.breed}</span>
                </div>

                <p>{cat.description}</p>

                <button 
                    className='details-button'
                    onClick={() => navigate(`/cats/${cat.id}`)}
                >
                    Ver detalles
                </button>
            </div>
        </section>
    )
}

export default CatCard