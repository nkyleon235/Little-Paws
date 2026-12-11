import { useState } from 'react'
import {useNavigate, Link} from 'react-router'

import AuthLayout from '../components/AuthLayout'
import { registerUser } from '../services/authApi'

import '../css/components/auth.css'
import '../css/pages/signup.css'

function Signup() {

    const navigate = useNavigate()
    
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault()

        setError('')

        if (password !== confirmPassword) {
            setError('Las contraseñas no coinciden')
            return
        }

        try {
            await registerUser(name, email, password)

            navigate('/login')

        } catch (error) {
            setError(error.message)
        }
    }

    return (
        <AuthLayout className='signup-card'>
            <div className='text'>
                <h1>¡Bienvenido!</h1>
            </div>
            
            <form className='form' onSubmit={handleSubmit}>
                <div className='space'>
                    <label htmlFor='name'>Nombre</label>
                    <input
                        type='text'
                        id='name'
                        name='name'
                        placeholder='Ingresa tu nombre'
                        autoComplete='name'
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>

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
                        placeholder='Crea una contraseña'
                        autoComplete='password'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <div className='space'>
                    <label htmlFor='confirmPassword'>
                        Confirmación de contraseña
                    </label>
                    <input
                        type='password'
                        id='confirmPassword'
                        name='confirmPassword'
                        placeholder='Confirma tu contraseña'
                        autoComplete='new-password'
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                    />
                </div>

                {error && <p className='error'>{error}</p>}
                
                <button type='submit'>
                    Registrarse
                </button>
            </form>

            <hr className='divider'/>

            <p className='footer'>
                ¿Ya tienes una cuenta?
                <Link to="/login">
                    Iniciar sesión
                </Link>
            </p>
        </AuthLayout>
    )
}

export default Signup