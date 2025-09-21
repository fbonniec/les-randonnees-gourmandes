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
        <p>
          <span className="bold">U</span>n simple clic sur un village vous ouvre
          les portes des lieux incontournables à visiter, des liens utiles…Vous
          découvrirez{" "}
          <span className="bold">
            une sélection de restaurants et d’adresses gourmandes
          </span>{" "}
          à ne pas manquer avec, en bonus, leurs recettes authentiques.
        </p>
        <p>
          <span className="bold">Des Caves, Domaines, Châteaux</span> pour
          découvrir des vins de notre terroir qui ont été sélectionnés. Parfois
          des hôtels, des Gîtes où vous arrêter…vous sont présentés.
        </p>
        <p>
          Sur votre route, vous rencontrerez des passionnés qui vous
          accueilleront avec chaleur et générosité
        </p>
      </article>
      <Image src={imageCard} width={900} height={800} alt="t" />
      {/* <CarteVar /> */}
    </section>
  );
}
