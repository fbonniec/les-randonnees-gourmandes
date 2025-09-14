import React from "react";
import Image from "next/image";
import aupsImg from "@/public/images/aupsBanner.jpg";

export default function Banner() {
  return (
    <section className="bannerSection">
      <div className="banner">
        <Image src={aupsImg} width={1000} alt="" />
        <div className="textWrapper">
          <h1>Aups</h1>
          <p className="population">2 200 habitants</p>
          <p className="officeLink">
            <span className="bold">Office Tourisme : </span>
            <a href="www.aups.fr">www.aups.fr</a>
          </p>
          <p className="officeLink">
            <span className="bold">Téléphone : </span>
            <a href="tel:0494675000">04 94 67 50 00</a>
          </p>
        </div>
      </div>
    </section>
  );
}
