import React from "react";
import Image from "next/image";
import aupsImg from "@/public/images/au-saint-marc.webp";
import logoForkRed from "@/public/images/logo_fork_red.png";

export default function Banner() {
  return (
    <section className="bannerRestaurantsSection">
      <div className="textWrapper">
        <h1>
          Au Saint Marc
          <Image
            className="ratingImg"
            src={logoForkRed}
            height={100}
            width={100}
            alt=""
          />
        </h1>
        <p className="population">
          Hôtel-Restaurant-Traiteur
          <br />
          Cave à Vin
        </p>
        <p className="officeLink">7 rue Jean-Pierre Aloisi- 83630 AUPS</p>
        <p className="officeLink">
          04 94 70 06 08 – Direction et cuisine A.Dimitch
        </p>
      </div>

      <div className="banner">
        <Image className="bgImg" src={aupsImg} width={1000} alt="" />
      </div>
    </section>
  );
}
