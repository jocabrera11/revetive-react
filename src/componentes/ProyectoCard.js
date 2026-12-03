import imagenPorDefecto from '../img/work-1.jpg';

// PROPS + DESESTRUCTURACIÓN ANIDADA: sacamos `proyecto` y de ahí sus campos
const ProyectoCard = ({ proyecto, onEditar, onEliminar }) => {
  const { id, titulo, categoria, imagen, descripcion } = proyecto;

  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm">
        {/* || : si no hay imagen, usa la imagen por defecto */}
        <img src={imagen || imagenPorDefecto} className="card-img-top" alt={titulo} />
        <div className="card-body">
          <h5 className="fw-bold">{titulo}</h5>
          <span className="badge badge-primary">{categoria}</span>
          {descripcion && <p className="mt-2 mb-0">{descripcion}</p>}
        </div>
        <div className="card-footer bg-white">
          <button className="btn btn-sm btn-outline-primary mr-2" onClick={() => onEditar(proyecto)}>
            Editar
          </button>
          <button className="btn btn-sm btn-outline-danger" onClick={() => onEliminar(id)}>
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProyectoCard;
