import Navbar from '../components/Navbar'
import '../css/pages/dashboard.css'

function MainPage() {
    return (
        <div className='main-page'>
            
            <Navbar />

            <main className='main-content'>
                <section className='main-header'>
                    <h1>Find your little friend</h1>
                    <p>
                        
                    </p>
                </section>

                <section className='cat-filters'>
                    {/* filtros */}
                </section>

                {/* <CatList/> */}

            </main>
        </div>
    )
}

export default MainPage