import { Link, NavLink } from 'react-router-dom';

// Array de objetos: texto del menú y la ruta a la que lleva
const enlaces = [
  { texto: 'Home', ruta: '/' },
  { texto: 'About', ruta: '/about' },
  { texto: 'Services', ruta: '/services' },
  { texto: 'Projects', ruta: '/projects' },
  { texto: 'News', ruta: '/news' },
  { texto: 'Contact', ruta: '/contact' },
];

const Header = () => {
  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-light">
        <div className="container">
          {/* Link navega sin recargar la página (a diferencia de <a href>) */}
          <Link to="/" className="navbar-brand">Reve<span className="text-primary">Tive.</span></Link>
          <ul className="navbar-nav ml-auto flex-row">
            {/* map() + desestructuración del objeto { texto, ruta } */}
            {enlaces.map(({ texto, ruta }) => (
              <li className="nav-item px-2" key={ruta}>
                {/* NavLink agrega la clase "active" al enlace de la página actual */}
                <NavLink to={ruta} end className="nav-link">{texto}</NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;
