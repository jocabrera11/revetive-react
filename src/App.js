import { useState, useEffect } from 'react';
import Header from './componentes/Header';
import Footer from './componentes/Footer';
import Filtros from './componentes/Filtros';
import FormularioProyecto from './componentes/FormularioProyecto';
import Proyectos from './componentes/Proyectos';
import { proyectos as proyectosIniciales } from './data/proyectos';

const App = () => {
  // ESTADO (useState) con DESESTRUCTURACIÓN DE ARREGLOS: [valor, funciónQueLoCambia]
  // Valor inicial: lo guardado en localStorage o, si no hay nada, los datos iniciales.
  const [proyectos, setProyectos] = useState(() => {
    const guardado = localStorage.getItem('proyectos');
    return guardado ? JSON.parse(guardado) : proyectosIniciales;
  });
  const [editando, setEditando] = useState(null); // proyecto que se está editando (o null)
  const [filtro, setFiltro] = useState('todos');

  // useEffect: se ejecuta cada vez que cambia `proyectos` y lo guarda en el navegador
  useEffect(() => {
    localStorage.setItem('proyectos', JSON.stringify(proyectos));
  }, [proyectos]);

  // CREATE: spread (...) copia el arreglo y agrega el nuevo al final
  const agregarProyecto = (nuevo) => {
    setProyectos([...proyectos, { ...nuevo, id: Date.now() }]);
  };

  // UPDATE: map() recorre y reemplaza solo el proyecto con el mismo id
  const actualizarProyecto = (actualizado) => {
    setProyectos(proyectos.map((p) => (p.id === actualizado.id ? actualizado : p)));
    setEditando(null);
  };

  // DELETE: filter() deja todos menos el que tiene ese id
  const eliminarProyecto = (id) => {
    if (window.confirm('¿Seguro que quieres eliminar este proyecto?')) {
      setProyectos(proyectos.filter((p) => p.id !== id));
      if (editando && editando.id === id) setEditando(null);
    }
  };

  // READ con filtro: solo mostramos los de la categoría elegida
  const proyectosVisibles =
    filtro === 'todos' ? proyectos : proyectos.filter((p) => p.categoria === filtro);

  return (
    <>
      <Header />
      <FormularioProyecto
        editando={editando}
        onAgregar={agregarProyecto}
        onActualizar={actualizarProyecto}
        onCancelar={() => setEditando(null)}
      />
      <Filtros filtro={filtro} onCambiarFiltro={setFiltro} />
      <Proyectos
        proyectos={proyectosVisibles}
        onEditar={setEditando}
        onEliminar={eliminarProyecto}
      />
      <Footer />
    </>
  );
};

export default App;
