import { Link, useNavigate } from "react-router-dom"
import "./Register.css"

const Register = () => {
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()
        navigate("/login")
    }

    return (
        <main className="register">
            <form className="register__card" onSubmit={handleSubmit}>
                <h1>Registrarse</h1>
                <input type="text" placeholder="Nombre" required />
                <input type="email" placeholder="Correo" required />
                <input type="password" placeholder="Contraseña" minLength={6} required />
                <button>Crear cuenta</button>
                <p>¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
            </form>
        </main>
    )
}

export default Register