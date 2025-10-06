import Image from "next/image";
// import CarteVar from "./Card";
import imageCard from "@/public/images/carte_du_var.jpeg";

export default function CardSection() {
  return (
    <section id="cardSection">
      <h2>PRET POUR UNE ESCAPADE SAVOUREUSE DANS LE VAR ?</h2>
      <article>
        <p>Suivez notre carte interactive :</p>
        <p>Des découvertes inoubliables vous attendent !</p>
        <p className="bold">
          Un simple clic sur un village vous ouvre les portes des lieux
          incontournables à visiter, des liens utiles…Vous découvrirez une
          sélection de restaurants et d’adresses gourmandes à ne pas manquer
          avec, en bonus, leurs recettes authentiques.
        </p>
        <p className="bold">
          Des Caves, Domaines, Châteaux pour découvrir des vins de notre terroir
          qui ont été sélectionnés. Parfois des hôtels, des Gîtes où vous
          arrêter…vous sont présentés.
        </p>
        <p className="bold">
          Sur votre route, vous rencontrerez des passionnés qui vous
          accueilleront avec chaleur et générosité
        </p>
      </article>
      <Image src={imageCard} width={900} height={800} alt="t" />
      {/* <CarteVar /> */}
    </section>
  );
}
