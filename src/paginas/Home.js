import { Link } from 'react-router-dom';

const Home = () => (
  <section className="container text-center py-5">
    <h1 className="mb-3">Bienvenido a Reve<span className="text-primary">Tive.</span></h1>
    <p className="mb-4">Empresa de desarrollo web y diseño. Mira nuestros proyectos y servicios.</p>
    <Link to="/projects" className="btn btn-primary mr-2">Ver proyectos</Link>
    <Link to="/services" className="btn btn-outline-primary">Ver servicios</Link>
  </section>
);

export default Home;
