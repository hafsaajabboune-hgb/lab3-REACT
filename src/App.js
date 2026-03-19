import { Routes, Route, Link } from 'react-router-dom';
import PagePrincipale from './PagePrincipale';
import PageAPropos from './PageAPropos';
import PageContactezNous from './PageContactezNous';
import GestionCompte from './GestionCompte';
import GestionMessages from './GestionMessages';
import './App.css';

function App() {
  return (
    <div className="conteneur-site">
      <header className="banniere-site">
        <h1 className="titre-site">Mon Application React</h1>
      </header>

      <nav className="menu-navigation">
        <Link to="/" className="lien-menu">Accueil</Link>
        <Link to="/apropos" className="lien-menu">À propos</Link>
        <Link to="/contact" className="lien-menu">Contact</Link>
      </nav>

      <main>
        <GestionCompte />
        <GestionMessages />

        <Routes>
          <Route path="/" element={<PagePrincipale />} />
          <Route path="/apropos" element={<PageAPropos />} />
          <Route path="/contact" element={<PageContactezNous />} />
        </Routes>
      </main>

      <footer className="pied-page">
        <p>© 2024 - Mon projet</p>
      </footer>
    </div>
  );
}

export default App;