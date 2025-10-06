import React from "react";
import Image from "next/image";
import aupsImg from "@/public/images/aupsBanner.jpg";

export default function Banner() {
  return (
    <section className="bannerSection">
      <h1>
        <div className="discover">A découvrir :</div>
        AUPS
        <br />
        Capitale de la Truffe noire
      </h1>

      <div className="banner">
        <Image src={aupsImg} width={850} alt="" />
      </div>
      <div className="textWrapper">
        <p>
          <strong>2 200 habitants</strong> - Office de Tourisme Place Frédéric
          Mistral avec
          <strong> La maison de la Truffe</strong>
        </p>
        <p>
          <span>Contact :</span>{" "}
          <a className="phone" href="tel:04 94 67 50 00">
            04 94 67 50 00
          </a>
          <span className="website">
            <a
              href="https://www.aups.fr"
              target="_blank"
              rel="noopener noreferrer"
            >
              www.aups.fr
            </a>
          </span>
        </p>
        <p>
          Capital du Verdon à environ 15km du lac de Sainte Croix, Aups est un
          village typique de Provence. De nombreuses promenades balisées et des
          excursions autour du lac de St Croix.
        </p>
      </div>
    </section>
  );
}
