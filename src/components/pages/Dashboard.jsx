import { Link } from "react-router-dom"
import "./Dashboard.css"

const datos = [
    { titulo: "Proyectos", valor: 12 },
    { titulo: "Visitas", valor: 1284 },
    { titulo: "Mensajes", valor: 7 },
]

const Dashboard = () => {
    return (
        <main className="dash">
            <header>
                <h1>Hola, Isaac</h1>
                <Link to="/login">Cerrar sesión</Link>
            </header>

            <section className="dash__cards">
                {datos.map(({ titulo, valor }) => (
                    <article key={titulo}>
                        <p>{titulo}</p>
                        <strong>{valor}</strong>
                    </article>
                ))}
            </section>
        </main>
    )
}

export default Dashboard