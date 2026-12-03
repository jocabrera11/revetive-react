import { Routes, Route } from 'react-router-dom';
import Header from './componentes/Header';
import Footer from './componentes/Footer';
import Home from './paginas/Home';
import About from './paginas/About';
import Services from './paginas/Services';
import ProyectosPage from './paginas/ProyectosPage';
import News from './paginas/News';
import Contact from './paginas/Contact';

// App.js ahora es el "layout": Header y Footer fijos, y en medio cambia la página según la URL
const App = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<ProyectosPage />} />
        <Route path="/news" element={<News />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
