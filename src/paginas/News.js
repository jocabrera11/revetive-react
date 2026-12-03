import Banner from '../componentes/Banner';
import { noticias } from '../data/noticias';

const News = () => (
  <>
    <Banner titulo="News" />
    <section className="container py-4">
      {noticias.map(({ id, titulo, fecha, resumen }) => (
        <div key={id} className="card mb-3">
          <div className="card-body">
            <h5>{titulo}</h5>
            <small className="text-muted">{fecha}</small>
            <p className="mb-0 mt-2">{resumen}</p>
          </div>
        </div>
      ))}
    </section>
  </>
);

export default News;
