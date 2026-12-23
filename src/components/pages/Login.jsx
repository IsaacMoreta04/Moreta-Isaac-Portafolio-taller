import { Link, useNavigate } from "react-router-dom"
import "./Login.css"
const Login = () => {
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()
        navigate("/dashboard")
    }

    return (
        <main className="login">
            <form className="login__card" onSubmit={handleSubmit}>
                <h1>Iniciar sesión</h1>
                <input type="email" placeholder="Correo" required />
                <input type="password" placeholder="Contraseña" required />
                <button>Entrar</button>
                <p>¿No tienes cuenta? <Link to="/registro">Regístrate</Link></p>
            </form>
        </main>
    )
}

export default Login