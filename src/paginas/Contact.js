import { useState } from 'react';
import Banner from '../componentes/Banner';

const Contact = () => {
  const [form, setForm] = useState({ nombre: '', correo: '', mensaje: '' });
  const [enviado, setEnviado] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setEnviado(true);
    setForm({ nombre: '', correo: '', mensaje: '' });
  };

  return (
    <>
      <Banner titulo="Contact" />
      <section className="container py-4">
        {enviado && <div className="alert alert-success">¡Mensaje enviado!</div>}
        <form onSubmit={handleSubmit}>
          <input name="nombre" className="form-control mb-3" placeholder="Nombre" value={form.nombre} onChange={handleChange} required />
          <input name="correo" type="email" className="form-control mb-3" placeholder="Correo" value={form.correo} onChange={handleChange} required />
          <textarea name="mensaje" rows="4" className="form-control mb-3" placeholder="Mensaje" value={form.mensaje} onChange={handleChange} required />
          <button type="submit" className="btn btn-primary">Enviar</button>
        </form>
      </section>
    </>
  );
};

export default Contact;
