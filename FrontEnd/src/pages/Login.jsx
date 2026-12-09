import AuthLayout from '../components/AuthLayout'
import '../css/components/auth.css'
import '../css/pages/login.css'

import {Link} from 'react-router'

function Login() {
    return (
        <AuthLayout className='login-card'>
            <div className='text'>
                <h1>¡Hola!</h1>
            </div>
            
            <form className='form'>
                <div className='space'>
                    <label htmlFor='email'>Correo</label>
                    <input
                        type='email'
                        id='email'
                        name='email'
                        placeholder='Ingresa tu correo'
                        autoComplete='email'
                        required
                    />
                </div>

                <div className='space'>
                    <label htmlFor='password'>Contraseña</label>
                    <input
                        type='password'
                        id='password'
                        name='password'
                        placeholder='Ingresa tu contraseña'
                        autoComplete='current-password'
                        required
                    />
                </div>

                <button type='submit'>
                    Iniciar sesión
                </button>
            </form>

            <hr className='divider'/>

            <p className='footer'>
                ¿No tienes una cuenta?
                <Link to="/Signup">
                    Regístrate
                </Link>
            </p>
        </AuthLayout>
    )
}

export default Login