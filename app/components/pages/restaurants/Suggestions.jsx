import React from "react";
import Image from "next/image";
import SuggestionCard from "./SuggestionCard";
import PracticalInformation from "./PracticalInformation";
import chequeDejeunerLogo from "@/public/images/cheque-dejeuner.png";
import ticketRestaurantLogo from "@/public/images/tickets-restaurants.jpg";
import cbLogo from "@/public/images/logo-cb.jpg";
import chequeDeTableLogo from "@/public/images/autocollant-cheque-de-table.png";

import amexLogo from "@/public/images/American_Express_logo.png";

export default function Suggestions() {
  return (
    <section className="suggestionSection">
      <h2>Quelques Suggestions</h2>
      <h3>BIENVENUE AU SAINT-MARC LE BOUCHON PROVENÇAL ALEXANDRE DIMITCH</h3>
      <p className="suggestionDescription">
        Amoureux de son métier, passionné de nature et exigeant sur la qualité
        des produits, le chef saura ravir votre palais par sa cuisine revisitée
        "faite maison". Aux gourmets, il proposera des suggestions à la truffe
        blanche en été et à la truffe noire en hiver.
      </p>
      <div className="suggestionWrapper">
        <div className="suggestionContentWrapper">
          <SuggestionCard
            title="Poulpe Grillé, mayonnaise
wasabi, encre de seiche…."
          />
          <SuggestionCard title="Duo de truite du Verdon" />
          <SuggestionCard
            title="Filet de poisson au feu de bois,
risotto crémeux…."
          />
          <SuggestionCard title="Pluma de Porc Ibérique" />
          <SuggestionCard
            title="Filet de Bœuf grillé, pomme
de terre fondante, aubergine…"
          />
          <SuggestionCard
            title="Esprit de la forêt : Mousse
chocolat blanc et marron…"
          />
          <SuggestionCard title="Crémeux citron, fraise…" />
        </div>
        <div className="practicialInfoWrapper">
          <PracticalInformation />
          <div className="paiementAccepted">
            <h3>Paiements acceptés</h3>
            <div className="paiementAcceptedWrapper">
              <Image src={chequeDejeunerLogo} width={100} height={50} alt="" />
              <Image
                src={ticketRestaurantLogo}
                width={100}
                height={50}
                alt=""
              />
              <Image src={cbLogo} width={100} height={50} alt="" />
              <Image src={chequeDeTableLogo} width={100} height={50} alt="" />
              <Image src={amexLogo} width={100} height={50} alt="" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
