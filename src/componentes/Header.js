// Función flecha + JSX. Nota: class -> className
const Header = () => {
  const enlaces = ['Home', 'About', 'Services', 'Projects', 'News', 'Contact'];

  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-light">
        <div className="container">
          <a href="/" className="navbar-brand">Reve<span className="text-primary">Tive.</span></a>
          <ul className="navbar-nav ml-auto flex-row">
            {/* map(): recorre el arreglo y genera un <li> por cada enlace */}
            {enlaces.map((texto) => (
              <li className="nav-item px-2" key={texto}>
                <a href="/" className="nav-link">{texto}</a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;
