import React from "react";
import Card from "./Card";

export default function RecommendedRestaurant() {
  return (
    <section className="recommendedSection">
      <h2>Notre sélection</h2>
      <p className="recommandedDescription">
        Nos restaurants et Adresses Gourmandes diversifiés feront frétiller vos
        papilles.
      </p>
      <p className="recommandedDescription">
        Chaque établissement présenté ici répond avec fierté à notre charte{" "}
        <span className="bold">« Qualité, Accueil, Talent »</span>.
      </p>
      <div className="cardWrapper">
        <Card
          title="Au Saint Marc"
          imgUrl="/images/au-saint-marc.webp"
          rating={1}
          siteUrl="https://www.lesaintmarc.com"
        />
        {/* <Card
          title="Le Provencal"
          imgUrl="/images/le-provencal.jpg"
          rating={1}
          siteUrl="https://www.hotelrestaurant-leprovencal.fr"
        />
        <Card
          title="Auberge de la tour"
          imgUrl="/images/auberge-de-la-tour.webp"
          rating={1}
          siteUrl="https://www.aubergedelatour.org"
        /> */}
        <Card
          title="Cave à vins : Le Saint Marc"
          imgUrl="/images/saint-marc-caves.jpg"
          siteUrl="https://www.lesaintmarc.com"
        />
        {/* <Card
          title="Cave à vins : Le Saint Marc"
          imgUrl="/images/saint-marc-caves.jpg"
          siteUrl="www.lesaintmarc.com"
        />
        <Card
          title="Cave à vins : Le Saint Marc"
          imgUrl="/images/saint-marc-caves.jpg"
          siteUrl="www.lesaintmarc.com"
        /> */}
      </div>
    </section>
  );
}
