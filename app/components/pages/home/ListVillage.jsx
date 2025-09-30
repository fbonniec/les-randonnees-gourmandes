import React from "react";
import villageList from "@/app/components/utils/villageList.json";
import Image from "next/image";
import grappeImage from "@/public/images/grappe-de-raisin.jpeg";
import listVillage1 from "@/public/images/listVillage1.png";
import listVillage2 from "@/public/images/listVillage2.png";
import Link from "next/link";

export default function ListVillage() {
  return (
    <section className="listVillage">
      <h2>
        "Découvrez ci-dessous les étapes savoureuses de notre parcours : Les
        numéros correspondent à ceux indiqués sur la carte interactive."
      </h2>
      <ul>
        {villageList.map((village, index) => (
          <li key={index}>
            <div className="number">{index + 1}</div>
            {village.isClicable ? (
              <Link href="/villages/83007">{village.name}</Link>
            ) : (
              <div>{village.name}</div>
            )}
            {village.isWine ? (
              <Image src={grappeImage} height={25} width={25} alt="" />
            ) : null}
          </li>
        ))}
      </ul>
      <div className="legendWrapper">
        <Image src={grappeImage} height={25} width={25} alt="" />
        <p>Découverte des vins locaux</p>
      </div>
      <div className="mainImg">
        <Image
          className="listVillage1"
          src={listVillage1}
          height={250}
          width={250}
          alt=""
        />
        <Image
          className="listVillage2"
          src={listVillage2}
          height={250}
          width={250}
          alt=""
        />
      </div>
    </section>
  );
}
