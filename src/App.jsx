import {
  HashRouter,
  NavLink,
  Route,
  Routes,
} from 'react-router-dom';

import { FiCloudRain } from 'react-icons/fi';

import Home from './templates/Home';
import Devs from './templates/Devs';

import './App.css';

export default function App() {
  return (
    <HashRouter>

      <div className="app-shell">

        <header className="site-header">

          <NavLink to="/" className="brand">
            <FiCloudRain />
            <span>Vai Chuvê<span className="brand-accent">?</span></span>
          </NavLink>

          <nav className="navigation">
            <NavLink to="/" end>
              Previsão
            </NavLink>

            <NavLink to="/devs">
              Desenvolvedores
            </NavLink>
          </nav>

        </header>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/devs" element={<Devs />} />
          <Route path="*" element={<Home />} />
        </Routes>

        <footer className="site-footer">

          <span>Vai Chuvê? © {new Date().getFullYear()}</span>

          <a
            href="https://open-meteo.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Dados meteorológicos: Open-Meteo
          </a>

        </footer>

      </div>

    </HashRouter>
  );
}
