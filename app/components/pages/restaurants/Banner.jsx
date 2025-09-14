import React from "react";
import Image from "next/image";
import aupsImg from "@/public/images/au-saint-marc.png";
import gourmetLogo from "@/public/images/gourmetLogo.png";

export default function Banner() {
  return (
    <section className="bannerRestaurantsSection">
      <div className="banner">
        <Image className="bgImg" src={aupsImg} width={1000} alt="" />
        <div className="textWrapper">
          <h1>Au Saint Marc</h1>
          <p className="population">Hôtel-Restaurant-Traiteur- Cave à Vin</p>
          <p className="officeLink">7 rue Jean-Pierre Aloisi- 83630 AUPS</p>
          <p className="officeLink">
            04 94 70 06 08 – Direction et cuisine A.Dimitch
          </p>
        </div>
        <Image
          className="ratingImg"
          src={gourmetLogo}
          height={100}
          width={100}
          alt=""
        />
      </div>
    </section>
  );
}
