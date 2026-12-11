import { useState, useEffect } from 'react'

import Navbar from '../components/Navbar'
import CatList from '../components/cats/CatList'

import { getCats } from '../services/catApi'

import '../css/pages/dashboard.css'

function MainPage() {

    const [cats, setCats] = useState([])
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchCats = async () => {

            try {
                const data = await getCats()
                setCats(data)

            } catch (error) {
                setError(error.message)

            } finally {
                setLoading(false)
            }
        };

        fetchCats()
    }, []);

    return (
        <div className='main-page'>
            
            <Navbar />

            <main className='main-content'>
                
                <section className='main-header'>
                    <h1>Find your little friend!</h1>
                </section>

                <section className='cat-filters'>
                    {/* filtros */}
                </section>

                {loading && <p>Cargando gatitos...</p>}

                {error && <p>{error}</p>}

                {!loading && !error && (
                    <CatList cats={cats}/>
                )}

            </main>
        </div>
    )
}

export default MainPage