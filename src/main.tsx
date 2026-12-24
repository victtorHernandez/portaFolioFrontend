import React from 'react';
import ReactDOM from 'react-dom/client';

import { PortfolioApp } from './PortfolioApp';
import './styles.css';
import './index.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('No se encontró el elemento raíz de la aplicación.');
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <PortfolioApp />
  </React.StrictMode>,
);
