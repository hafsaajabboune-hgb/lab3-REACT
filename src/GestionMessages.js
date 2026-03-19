import { useState } from 'react';

function GestionMessages() {
  const [messages, setMessages] = useState(3);

  return (
    <div className="bloc-fonctionnalite">
      <h3 className="titre-bloc">Messages</h3>
      {messages > 0 ? (
        <p>Vous avez {messages} message(s)</p>
      ) : (
        <p>Aucun message</p>
      )}
      <button onClick={() => setMessages(messages + 1)}>Ajouter</button>
      <button onClick={() => setMessages(Math.max(0, messages - 1))}>Enlever</button>
      <button onClick={() => setMessages(0)}>Effacer</button>
    </div>
  );
}

export default GestionMessages;