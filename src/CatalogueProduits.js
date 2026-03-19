function CatalogueProduits() {
  const produits = [
    { id: 1, nom: "Ordinateur", prix: "599€" },
    { id: 2, nom: "Souris", prix: "29€" },
    { id: 3, nom: "Clavier", prix: "79€" }
  ];

  return (
    <div>
      <h3>Nos produits</h3>
      <ul>
        {produits.map(produit => (
          <li key={produit.id}>
            {produit.nom} - {produit.prix}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CatalogueProduits;