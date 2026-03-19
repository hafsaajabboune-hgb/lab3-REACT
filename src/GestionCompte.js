import { useState } from 'react';

function GestionCompte() {
  const [connecte, setConnecte] = useState(false);

  return (
    <div className="bloc-fonctionnalite">
      <h3 className="titre-bloc">Mon compte</h3>
      {connecte ? (
        <p>Connecté</p>
      ) : (
        <p>Déconnecté</p>
      )}
      <button onClick={() => setConnecte(!connecte)}>
        {connecte ? 'Déconnexion' : 'Connexion'}
      </button>
    </div>
  );
}

export default GestionCompte;