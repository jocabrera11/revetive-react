const categorias = ['todos', 'web', 'mobile', 'desktop'];

// Props desestructuradas: { filtro, onCambiarFiltro }
const Filtros = ({ filtro, onCambiarFiltro }) => {
  return (
    <div className="container text-center mb-4">
      {categorias.map((cat) => (
        <button
          key={cat}
          // Operador ternario: clase distinta si es el filtro activo
          className={`btn mx-1 ${filtro === cat ? 'btn-primary' : 'btn-outline-primary'}`}
          onClick={() => onCambiarFiltro(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default Filtros;
