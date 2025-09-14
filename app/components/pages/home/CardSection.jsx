import CarteVar from "./Card";

export default function CardSection() {
  return (
    <section id="cardSection">
      <h2>Trouver un restaurant</h2>
      <article>
        <p>PRET POUR UNE ESCAPADE SAVOUREUSE DANS LE VAR ?</p>
        <p>
          Un simple clic sur un village vous ouvre les portes des lieux
          incontournables à visiter, des liens utiles… Une sélection de
          restaurants et d’adresses gourmandes à ne pas manquer avec, en bonus,
          leurs recettes authentiques. Caves, Domaines, Châteaux pour découvrir
          des vins de notre terroir qui ont été soigneusement choisis. Parfois
          des hôtels, des Gîtes où vous arrêter…vous sont présentés.
        </p>
      </article>
      <CarteVar />
    </section>
  );
}
