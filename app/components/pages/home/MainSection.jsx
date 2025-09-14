import React from "react";
import Image from "next/image";
import homepageImage from "@/public/images/homepage.jpg";

export default function MainSection() {
  return (
    <section className="homeMainSection">
      <div className="titleWrapper">
        <h1>RANDONNEE GOURMANDE DANS LE VAR</h1>
        <p>Un voyage entre Nature, Patrimoine et Gastronomie</p>
      </div>
      <div className="presentationWrapper">
        <Image
          className="homepageImg"
          height={465}
          width={695}
          src={homepageImage}
          alt=""
        />
        <div className="textWrapper">
          <p>
            Ce site est une invitation. Que vous soyez Varois curieux ou
            visiteur de passage, laissez-vous guider par les charmes discrets et
            l’âme vibrante de ces villages. L’authenticité du Var ne s’explique
            pas, elle se vit !!
          </p>
          <p>
            Le Var vous invite à un voyage culinaire haut en couleurs, porté par
            un savoir-faire généreux et authentique !
          </p>
        </div>
      </div>
    </section>
  );
}
