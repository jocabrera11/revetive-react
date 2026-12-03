import ProyectoCard from './ProyectoCard';

const Proyectos = ({ proyectos, onEditar, onEliminar }) => {
  return (
    <section className="container py-4">
      <h2 className="text-center mb-4">Projects</h2>
      <div className="row">
        {/* Renderizado condicional con && : mensaje si la lista está vacía */}
        {proyectos.length === 0 && (
          <p className="text-center w-100">No hay proyectos en esta categoría.</p>
        )}
        {proyectos.map((p) => (
          // Pasamos el objeto completo `proyecto` y las funciones como props
          <ProyectoCard key={p.id} proyecto={p} onEditar={onEditar} onEliminar={onEliminar} />
        ))}
      </div>
    </section>
  );
};

export default Proyectos;
