import React from "react";
import Image from "next/image";
import aups1 from "@/public/images/visitingSection/Aups1.jpeg";
import aups4 from "@/public/images/visitingSection/Aups4.jpeg";
import aups3 from "@/public/images/visitingSection/Aups3.jpeg";
import aups2 from "@/public/images/collegiale.jpg";
import aups5 from "@/public/images/eglise-lavoir.jpg";
import aups6 from "@/public/images/chappel-saint-pierre.jpg";

export default function VisitingSection() {
  return (
    <section className="visitingSection">
      <p className="intro">
        <strong>A voir ou à Visiter </strong>: Les ruines d’un château fort avec
        ses portes et remparts des XIIe siècle- La chapelle Notre
        Dame-De-La-Délivrance avec son orgue de type Agati-La Tour de l’horloge
        au campanile en fer forgé (classé monument historique- Dans la chapelle
        du Couvent des Ursulines, le musée Simon Ségal avec ses toiles- Le
        moulin à huile…)
      </p>
      <div className="visitingWrapper">
        <div className="imgWraper">
          <div className="img">
            <Image src={aups1} alt="" />
          </div>
        </div>
        <div className="imgWraper">
          <div className="img">
            <Image src={aups3} alt="" />
          </div>
        </div>
        <div className="imgWraper">
          <div className="img">
            <Image src={aups4} alt="" />
          </div>
        </div>
      </div>
      <p className="visitingText">
        Le centre-ville : Des vieilles rues pittoresques bordées de maisons
        médiévales où vous pourrez admirer de superbes portes et fontaines,
        richesse historique qui remonte aux Gallo-Romains.
      </p>
      <div className="visitingWrapper">
        <div className="imgWraper">
          <div className="img">
            <Image src={aups6} alt="" />
          </div>
        </div>
        <div className="imgWraper">
          <div className="img">
            <Image src={aups2} alt="" />
          </div>
        </div>
        <div className="imgWraper">
          <div className="img">
            <Image src={aups5} alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}
