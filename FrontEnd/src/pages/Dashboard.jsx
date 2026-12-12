import { useState, useEffect } from 'react'

import Navbar from '../components/Navbar'
import CatList from '../components/cats/CatList'

import { getCats } from '../services/catApi'

import '../css/pages/dashboard.css'

function MainPage() {

    const [cats, setCats] = useState([])
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(true)

    const [searchTerm, setSearchTerm] = useState('')
    const [ageFilter, setAgeFilter] = useState('all')
    const [sexFilter, setSexFilter] = useState('all')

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

    const filteredCats = cats.filter(cat =>{
        const matchesName = cat.name
            .toLowerCase()
            .includes(searchTerm.toLocaleLowerCase().trim())

        const matchesAge =
            ageFilter === 'all' || cat.age === Number(ageFilter)

        const matchesSex =
            sexFilter === 'all' || cat.sex === sexFilter

        return matchesName && matchesAge && matchesSex
    })

    return (
        <div className='main-page'>
            
            <Navbar 
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
            />

            <main className='main-content'>
                
                <section className='main-header'>
                    <h1>Find your little friend!</h1>
                </section>

                <section className='cat-filters'>

                    <div className='filter-group'>
                        <label htmlFor='age-filter'>Edad</label>

                        <select
                            id='age-filter'
                            value={ageFilter}
                            onChange={(e) => setAgeFilter(e.target.value)}
                        >
                            <option value='all'>Todas las edades</option>
                            {[...new Set(cats.map(cat => cat.age))]
                                .sort((a, b) => a - b)
                                .map(age => (
                                    <option key={age} value={age}>
                                        {age} meses
                                    </option>
                                ))
                            }
                        </select>
                    </div>

                    <div className='filter-group'>
                        <label htmlFor='sex-filter'>Sexo</label>

                        <select
                            id='sex-filter'
                            value={sexFilter}
                            onChange={(e) => setSexFilter(e.target.value)}
                        >
                            <option value='all'>Todos</option>                            
                            <option value='MALE'>Macho</option>
                            <option value='FEMALE'>Hembra</option>
                        </select>
                    </div>

                </section>

                {loading && <p>Cargando gatitos...</p>}

                {error && <p>{error}</p>}

                {!loading && !error && (
                    <CatList cats={filteredCats}/>
                )}
            </main>
        </div>
    )
}

export default MainPage