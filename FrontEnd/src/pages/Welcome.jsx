import AuthLayout from '../components/AuthLayout'
import '../css/components/auth.css'
import '../css/pages/welcome.css'

import {Link} from 'react-router'

function Welcome() {
    return (
        <AuthLayout className='welcome-card'>
            <div className='text'>
                <h1>Little Paws</h1>
                <h2>Centro de Adopción</h2>

                <p>Find your litte friend</p>
            </div>
            
            <div className='button'>
                <Link to="/Login">
                    Iniciar sesión
                </Link>
                
                <Link to="/Signup">
                    Registrarse
                </Link>
            </div>
        </AuthLayout>
    )
}

export default Welcome