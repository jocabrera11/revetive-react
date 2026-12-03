const ServicioCard = ({ nombre, icono }) => (
  <div className="col-md-3 text-center mb-4">
    <img src={icono} alt={nombre} width="64" className="mb-2" />
    <h5>{nombre}</h5>
  </div>
);

export default ServicioCard;
