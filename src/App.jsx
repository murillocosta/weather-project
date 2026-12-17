import { FiCloudRain } from 'react-icons/fi';

import Home from './templates/Home';

import './App.css';

export default function App() {
  return (
    <div className="app-shell">

      <header className="site-header">

        <a href="./" className="brand">

          <FiCloudRain />

          <span>
            Vai Chuvê
            <span className="brand-accent">?</span>
          </span>

        </a>

      </header>

      <Home />

      <footer className="site-footer">

        <span>
          Vai Chuvê? © {new Date().getFullYear()}
        </span>

        <a
          href="https://open-meteo.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Dados meteorológicos: Open-Meteo
        </a>

      </footer>

    </div>
  );
}