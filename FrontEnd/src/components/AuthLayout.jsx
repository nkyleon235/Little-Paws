import '../css/components/auth.css'

function AuthLayout({children, className=''}) {
    return (
        <div className='container'>
            <div className={`card ${className}`}>
                {children}
            </div>
        </div>
    );
}

export default AuthLayout