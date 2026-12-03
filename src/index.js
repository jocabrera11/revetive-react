import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './css/bootstrap.css';
import './css/maicons.css';
import './css/theme.css';
import App from './App';

// BrowserRouter envuelve la app para poder usar rutas (URLs) dentro de ella
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
