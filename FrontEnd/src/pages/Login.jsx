import { useState } from 'react'
import { useNavigate, Link } from 'react-router'

import AuthLayout from '../components/AuthLayout'
import { loginUser } from '../services/authApi'

import '../css/components/auth.css'
import '../css/pages/login.css'

function Login() {

    const navigate = useNavigate()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault()

        setError('')

        try {
            await loginUser(email, password)

            navigate('/home')

        } catch (error) {
            setError(error.message)
        }
    }

    return (
        <AuthLayout className='login-card'>
            <div className='text'>
                <h1>¡Hola!</h1>
            </div>
            
            <form className='form' onSubmit={handleSubmit}>
                <div className='space'> 
                    <label htmlFor='email'>Correo</label>
                    <input
                        type='email'
                        id='email'
                        name='email'
                        placeholder='Ingresa tu correo'
                        autoComplete='email'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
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
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                {error && <p className='error'>{error}</p>}

                <button type='submit'>
                    Iniciar sesión
                </button>
            </form>

            <hr className='divider'/>

            <p className='footer'>
                ¿No tienes una cuenta?
                <Link to="/signup">
                    Regístrate
                </Link>
            </p>
        </AuthLayout>
    )
}

export default Login