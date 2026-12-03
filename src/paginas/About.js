import Banner from '../componentes/Banner';
import foto from '../img/about.jpg';

const About = () => (
  <>
    <Banner titulo="About" />
    <section className="container py-4">
      <div className="row align-items-center">
        <div className="col-md-6 mb-3">
          <img src={foto} alt="Equipo" className="img-fluid rounded" />
        </div>
        <div className="col-md-6">
          <h2>Quiénes somos</h2>
          <p>Somos un equipo dedicado a crear sitios web y aplicaciones con diseño moderno y código ordenado.</p>
        </div>
      </div>
    </section>
  </>
);

export default About;
