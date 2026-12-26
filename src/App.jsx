import produits from "./data/produits.json";
import Navbar from "./components/Navbar.jsx";
import Banniere from "./components/Banniere.jsx";
import CarteProduit from "./components/CarteProduit.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <Banniere titre="La tech au meilleur prix en Algérie" texte="Livraison dans les 58 wilayas · Paiement à la livraison" />
      <main className="contenu">
        <p className="compteur">{produits.length} produits</p>
        <section className="grille">
          {produits.map((produit) => (
            <CarteProduit key={produit.id} produit={produit} />
          ))}
        </section>
      </main>
    </>
  );
}
