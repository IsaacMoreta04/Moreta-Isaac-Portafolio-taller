import "./About.css"
import girl from "/src/assets/girl.svg"
import Swal from 'sweetalert2'

const About = () => {
    const alerta = ()=> {
        Swal.fire({
            title: 'Error',
            text: 'URL no encontrada',
            icon: 'error',
            confirmButtonText: 'OK'
        })
    }
    return (
        <section className="about">
            <div className="about__content">
                <h2 className="about__title">Acerca de mí</h2>
                <p className="about__paragraph">Sor desarrollador</p>
                <p className="about__paragraph">Aprendizaje continuo</p>
                <a href="#" className="btn btn__light" onClick={alerta}>Ver mi GitHub</a>
            </div>
            <figure className="about__figure">
                <img src={girl} alt="developer" className="about__picture"/>
            </figure>
        </section>
    )
}

export default About
