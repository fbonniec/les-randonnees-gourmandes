import React from "react";
import Image from "next/image";
import logoForkGreen from "@/public/images/logo_fork_green.png";
import logoForkRed from "@/public/images/logo_fork_red.png";
import logoForkBlue from "@/public/images/logo_fork_blue.png";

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
          <div className="bold">Caves et vignobles</div>
        </div>
      </h2>
      <div className="flex-row">
        <article className="ratingContent">
          <div className="ratingWrapper">
            <div className="ratingBgImg">
              <Image src={logoForkGreen} height={80} width={80} alt="" />
            </div>
            <p className="ratingTitle">Simple et bon</p>
          </div>
          <div className="ratingWrapper">
            <div className="ratingBgImg">
              <Image src={logoForkRed} height={80} width={80} alt="" />
            </div>
            <p className="ratingTitle">Table Gourmande</p>
          </div>
          <div className="ratingWrapper">
            <div className="ratingBgImg">
              <Image src={logoForkBlue} height={80} width={80} alt="" />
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
            height={200}
            width={200}
            alt=""
          />
        </article>
        <article className="ratingDescription">
          <p>Laissez vos sens s’éveiller au gré des saveurs :</p>
          <p className="colored-section">
            Nos restaurants et Adresses Gourmandes diversifiés feront frétiller
            vos papilles. Chaque établissement présenté ici répond avec fierté à
            notre charte.
          </p>
          <p className="slogan">« Qualité, Accueil, Talent »</p>
          <div className="imgWrapper">
            <Image src={imagePlat1} height={200} width={200} alt="" />
            <Image src={imagePlat2} height={200} width={200} alt="" />
          </div>
        </article>
      </div>
    </section>
  );
}
