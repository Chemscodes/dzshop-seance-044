import { formaterPrix, nomsCategories } from "../outils.js";

export default function CarteProduit({ produit }) {
  const rupture = produit.stock === 0;

  return (
    <article className={rupture ? "carte en-rupture" : "carte"}>
      <img src={produit.image} alt={produit.nom} />
      <div className="carte-corps">
        <span className="carte-categorie">{nomsCategories[produit.categorie]}</span>
        <h3>{produit.nom}</h3>
        {rupture && <span className="badge badge-rupture">Rupture de stock</span>}
        {!rupture && produit.stock <= 5 && (
          <span className="badge badge-bientot">Plus que {produit.stock} en stock</span>
        )}
        <p className="carte-prix">{formaterPrix(produit.prix)}</p>
      </div>
    </article>
  );
}
