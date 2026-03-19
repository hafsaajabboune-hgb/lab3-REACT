function ListeTaches() {
  const produits = [
    { id: 1, nom: " Café Arabica", prix: "4.99€" },
    { id: 2, nom: "Thé Vert", prix: "3.50€" },
    { id: 3, nom: "Matcha Latte", prix: "5.99€" },
    { id: 4, nom: " Chocolat Chaud", prix: "4.50€" }
  ];

  return (
    <div>
      <h3>Nos produits phares :</h3>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {produits.map((produit) => (
          <li key={produit.id} style={{ 
            padding: '10px', 
            margin: '5px', 
            backgroundColor: '#f9f9f9',
            borderRadius: '5px'
          }}>
            <strong>{produit.nom}</strong> - {produit.prix}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListeTaches;