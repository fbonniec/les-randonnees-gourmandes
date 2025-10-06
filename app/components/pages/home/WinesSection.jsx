import React from "react";
import Image from "next/image";
import winePicture from "@/public/images/wineRoad.jpeg";

export default function WinesSection() {
  return (
    <section className="WineRoadSection">
      <article>
        <h2>Partez avec nous sur la Route des Vins !</h2>
        <p>
          Découvrez les richesses viticoles de notre région à travers une
          sélection de caves, domaines, châteaux et coopératives qui incarnent
          l’excellence et la passion.
        </p>
        <p>
          Nos vins d’appellation AOC — Côtes de Provence, Coteaux Varois et Vins
          de Pays du Var — naissent d’un subtil équilibre entre la terre, le
          soleil, l’eau et le savoir-faire. C’est cette alchimie précieuse qui
          donne naissance à des crus généreux, raffinés et chargés d’émotion.
        </p>
        <p>
          " Découvrez notre sélection. de vignerons passionnés, prêt a vous
          accueillir et a vous faire vivre une experience innoubliable autour de
          leurs meilleurs vins. "
        </p>
        <div className="wavy-div"></div>
      </article>
      <div className="imgWrapper">
        <Image alt="" src={winePicture} width={1000} height={900} />
      </div>
    </section>
  );
}
