export default function Banniere({ titre, texte }) {
  return (
    <section className="banniere">
      <h1>{titre}</h1>
      <p>{texte}</p>
    </section>
  );
}
