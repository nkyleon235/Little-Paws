import {Search, UserRound, X, Power} from 'lucide-react'
import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router'

import '../css/components/navbar.css'

function Navbar({ searchTerm, onSearchChange }) {
    const [showSearch, setShowSearch] = useState(false)

    const navigate = useNavigate()
    const location = useLocation()

    const isProfile = location.pathname === "/profile"

    const handleProfile = () => {

        if (isProfile) {
            localStorage.removeItem("user")
            navigate("/login")

        } else {
            navigate("/profile")

        }
    }

    return (
        <nav className='navbar'>
            <div className='navbar-logo'>
                <h2>Little Paws</h2>
            </div>

            <div className='navbar-action'>
                {showSearch && (
                    <div className='search-container'>
                        <input
                            type='text'
                            placeholder='Buscar...'
                            className='search-input' 
                            value={searchTerm}
                            onChange={(e) => onSearchChange(e.target.value)}                   
                        />
                    </div>   
                )}

                <button 
                    className='navbar-button' 
                    aria-label='Buscar'
                    onClick={() => setShowSearch(!showSearch)}
                >
                    {showSearch ? <X /> : <Search />}
                </button>

                <button 
                    className='navbar-button' 
                    aria-label={isProfile ? 'Cerrar sesión' : 'Mi perfil'}
                    onClick={handleProfile}
                >
                    {isProfile ? <Power /> : <UserRound />}
                </button>
            </div>
        </nav>
    )
}

export default Navbar