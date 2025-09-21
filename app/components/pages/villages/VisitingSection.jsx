import React from "react";
import VisitingCard from "./VisitingCard";

export default function VisitingSection() {
  return (
    <section className="visitingSection">
      <h2>A voir ou à visiter ...</h2>
      <div className="visitingWrapper">
        <VisitingCard
          title="Chapelle St Pierre-Château aux Tourelles"
          siteUrl="https://www.lacs-gorges-verdon.fr/voir-visiter/sites-et-monuments/5285-chapelle-saint-pierre.html"
          imgUrl="/images/chappel-saint-pierre.jpg"
        />
        <VisitingCard
          title="Lavoir"
          siteUrl="https://www.lacs-gorges-verdon.fr/voir-visiter/sites-et-monuments/5492-fontaine-lavoir-rue-notre-dame.html"
          imgUrl="/images/eglise-lavoir.jpg"
        />
        <VisitingCard
          title="Collégiale"
          siteUrl="https://diocese.mc/service/tourisme/actualites/les-escapades-de-jean-pierre-la-collegiale-saint-pancrace-de-aups"
          imgUrl="/images/collegiale.jpg"
        />
      </div>
    </section>
  );
}
