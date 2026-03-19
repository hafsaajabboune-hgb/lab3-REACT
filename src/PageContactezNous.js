import { useState } from 'react';

function PageContactezNous() {
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message envoyé');
  };

  return (
    <div>
      <h2>Contactez-nous</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nom:</label>
          <input value={nom} onChange={(e) => setNom(e.target.value)} />
        </div>
        <div>
          <label>Email:</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <button type="submit">Envoyer</button>
      </form>
    </div>
  );
}

export default PageContactezNous;