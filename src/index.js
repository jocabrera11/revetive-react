import React from 'react';
import ReactDOM from 'react-dom/client';
import './css/bootstrap.css';
import './css/maicons.css';
import './css/theme.css';
import App from './App';

// index.js: renderiza <App /> dentro del <div id="root"> de public/index.html
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
