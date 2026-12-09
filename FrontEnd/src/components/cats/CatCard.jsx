import { Heart } from 'lucide-react'
import '../../css/components/catcard.css'

function CatCard({cat}) {
    return (
        <section>
            <div className='catcard-img'>
                <img src={cat.image_url} alt={cat.name}/>

                <button className='fav-button' aria-label='Agregar a favoritos'>
                    <Heart/>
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

                <button className='details-button'>
                    Ver detalles
                </button>
            </div>
        </section>
    )
}

export default CatCard