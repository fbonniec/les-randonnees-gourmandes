import React from "react";
import Caroussel from "./Caroussel";
export default function RadioSection() {
  return (
    <section className="radioSection">
      <h2>Rendez-vous avec nos partenaires radio !</h2>
      <p className="radioSectionDescription">
        Ne manquez pas votre prochain rendez-vous Gourmand et Voyageur !
      </p>
      <p className="radioSectionDescription">
        Avec nos radios locales, plongez au cœur du Var à travers les recettes
        savoureuses de nos chefs restaurateurs et la découverte des villages
        authentiques présentés dans notre guide « Randonnée Gourmande ». À
        l’heure et au jour indiqués, branchez-vous et laissez- vous inspirer par
        les saveurs, les traditions et les secrets bien gardés de notre belle
        région.
      </p>
      <Caroussel />
    </section>
  );
}
