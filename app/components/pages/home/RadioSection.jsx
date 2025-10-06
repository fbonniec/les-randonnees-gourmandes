import React from "react";
import Caroussel from "./Caroussel";
export default function RadioSection() {
  return (
    <section className="radioSection">
      <h2>
        Rendez-vous avec nos partenaires Radios, pour découvrir les recettes de
        nos chefs-restaurateurs Varois !
      </h2>
      <p className="radioSectionDescription">
        Ne manquez pas votre prochain rendez-vous Gourmand et Voyageur !
      </p>
      <p className="radioSectionDescription">
        Plongez au cœur du Var à la découverte de nos villages authentiques et
        des recettes savoureuses de nos chefs-restaurateurs. À l’heure et au
        jour indiqués, branchez-vous et laissez-vous inspirer par les saveurs,
        les traditions et les secrets de notre belle région.
      </p>
      <h3>Retrouvez nos émissions radios avec nos partenaires :</h3>
      <Caroussel />
    </section>
  );
}
