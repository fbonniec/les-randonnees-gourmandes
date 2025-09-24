import React from "react";
import Image from "next/image";
import simpleLogo from "@/public/images/simpleLogo.png";
import gourmandLogo from "@/public/images/gourmandLogo.png";
import gourmetLogo from "@/public/images/gourmetLogo.png";

import imagePlat1 from "@/public/images/plat/plat-1.jpeg";
import imagePlat2 from "@/public/images/plat/plat-2.jpeg";

import mainLogo from "@/public/images/logo.png";

export default function RatingSection() {
  return (
    <section className="ratingSection">
      <h2>
        <span> Savourez le meilleur du Var avec nos </span>{" "}
        <div className="moovingWrapper">
          <div className="bold">Restaurants</div>
          <div className="bold">Adresses gourmandes</div>
          <div className="bold">Traiteurs</div>
          <div className="bold">Pizzerias</div>
          <div className="bold">Caves a vins</div>
        </div>
      </h2>
      <div className="flex-row">
        <article className="ratingContent">
          <div className="ratingWrapper">
            <div className="ratingBgImg">
              <Image src={simpleLogo} height={60} width={60} alt="" />
            </div>
            <p className="ratingTitle">Simple et bon</p>
          </div>
          <div className="ratingWrapper">
            <div className="ratingBgImg">
              <Image src={gourmandLogo} height={60} width={60} alt="" />
            </div>
            <p className="ratingTitle">Table Gourmande</p>
          </div>
          <div className="ratingWrapper">
            <div className="ratingBgImg">
              <Image src={gourmetLogo} height={60} width={60} alt="" />
            </div>
            <p className="ratingTitle">Fin Gourmet</p>
          </div>
          <p className="colored-section">
            Menus, Tarifs et Suggestions sont donnés à titre indicatif car la
            créativité des chefs évolue au fil des saisons. En cadeau, certains
            vous partagent même une de leurs Recettes.
          </p>
          <div className="imgInvertWrapper">
            <Image src={imagePlat1} height={200} width={200} alt="" />
            <Image src={imagePlat2} height={200} width={200} alt="" />
          </div>
          <Image
            className="logoImg"
            src={mainLogo}
            height={150}
            width={150}
            alt=""
          />
        </article>
        <article className="ratingDescription">
          <p>Laissez vos sens s’éveiller au gré des saveurs :</p>
          <p className="colored-section">
            Nos restaurants et Adresses Gourmandes diversifiés feront frétiller
            vos papilles. Chaque établissement présenté ici répond avec fierté à
            notre charte{" "}
            <span className="bold">« Qualité, Accueil, Talent »</span>.
          </p>
          <div className="imgWrapper">
            <Image src={imagePlat1} height={200} width={200} alt="" />
            <Image src={imagePlat2} height={200} width={200} alt="" />
          </div>
        </article>
      </div>
    </section>
  );
}
