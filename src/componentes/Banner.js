// Componente reutilizable: recibe el título por props
const Banner = ({ titulo }) => (
  <div className="bg-primary text-white text-center py-5 mb-4">
    <h1 className="mb-0">{titulo}</h1>
  </div>
);

export default Banner;
