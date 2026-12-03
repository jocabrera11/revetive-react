import Banner from '../componentes/Banner';
import ServicioCard from '../componentes/ServicioCard';
import { servicios } from '../data/servicios';

const Services = () => (
  <>
    <Banner titulo="Services" />
    <section className="container py-4">
      <div className="row">
        {servicios.map(({ id, nombre, icono }) => (
          <ServicioCard key={id} nombre={nombre} icono={icono} />
        ))}
      </div>
    </section>
  </>
);

export default Services;
