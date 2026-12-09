import AuthLayout from '../components/AuthLayout'
import '../css/components/auth.css'
import '../css/pages/signup.css'

import {Link} from 'react-router'

function Signup() {
    return (
        <AuthLayout className='signup-card'>
            <div className='text'>
                <h1>¡Bienvenido!</h1>
            </div>
            
            <form className='form'>
                <div className='space'>
                    <label htmlFor='name'>Nombre</label>
                    <input
                        type='text'
                        id='name'
                        name='name'
                        placeholder='Ingresa tu nombre'
                        autoComplete='name'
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
                        required
                    />
                </div>

                <div className='space'>
                    <label htmlFor='confirmPassword'>Confirmación de contraseña</label>
                    <input
                        type='password'
                        id='confirmPassword'
                        name='confirmPassword'
                        placeholder='Confirma tu contraseña'
                        autoComplete='new-password'
                        required
                    />
                </div>
                
                <button type='submit'>
                    Registrarse
                </button>
            </form>

            <hr className='divider'/>

            <p className='footer'>
                ¿Ya tienes una cuenta?
                <Link to="/Login">
                    Iniciar sesión
                </Link>
            </p>
        </AuthLayout>
    )
}

export default Signup