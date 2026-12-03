import { useState, useEffect } from 'react';

const vacio = { titulo: '', categoria: 'web', imagen: '', descripcion: '' };

const FormularioProyecto = ({ editando, onAgregar, onActualizar, onCancelar }) => {
  // FORMULARIO CONTROLADO: el estado `form` guarda lo que se escribe en los inputs
  const [form, setForm] = useState(vacio);

  // Cuando se pulsa "Editar", llenamos el formulario con los datos de ese proyecto
  useEffect(() => {
    setForm(editando ? editando : vacio);
  }, [editando]);

  // Un solo handler para todos los inputs: usa DESESTRUCTURACIÓN de e.target
  // y nombre de propiedad dinámico [name]
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // evita que la página se recargue
    if (form.titulo.trim() === '') return; // validación sencilla

    if (editando) {
      onActualizar(form);
    } else {
      onAgregar(form);
      setForm(vacio);
    }
  };

  return (
    <section className="container py-4">
      {/* Renderizado condicional: el título cambia según si editamos o creamos */}
      <h2 className="text-center mb-4">{editando ? 'Editar proyecto' : 'Nuevo proyecto'}</h2>
      <form onSubmit={handleSubmit} className="row">
        <div className="col-md-6 mb-3">
          <input
            name="titulo"
            className="form-control"
            placeholder="Título"
            value={form.titulo}
            onChange={handleChange}
          />
        </div>
        <div className="col-md-6 mb-3">
          <select
            name="categoria"
            className="form-control"
            value={form.categoria}
            onChange={handleChange}
          >
            <option value="web">web</option>
            <option value="mobile">mobile</option>
            <option value="desktop">desktop</option>
          </select>
        </div>
        <div className="col-md-12 mb-3">
          <input
            name="imagen"
            className="form-control"
            placeholder="URL de la imagen (opcional)"
            value={form.imagen}
            onChange={handleChange}
          />
        </div>
        <div className="col-md-12 mb-3">
          <textarea
            name="descripcion"
            className="form-control"
            rows="2"
            placeholder="Descripción"
            value={form.descripcion}
            onChange={handleChange}
          />
        </div>
        <div className="col-12 text-center">
          <button type="submit" className="btn btn-primary mx-1">
            {editando ? 'Guardar cambios' : 'Agregar'}
          </button>
          {editando && (
            <button type="button" className="btn btn-secondary mx-1" onClick={onCancelar}>
              Cancelar
            </button>
          )}
        </div>
      </form>
    </section>
  );
};

export default FormularioProyecto;
