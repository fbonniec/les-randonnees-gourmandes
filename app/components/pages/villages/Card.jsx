import React from "react";
import Link from "next/link";
import Image from "next/image";
import logoForkBlue from "@/public/images/logo_fork_blue.png";
import logoForkRed from "@/public/images/logo_fork_red.png";

export default function Card({ title, imgUrl, rating, siteUrl }) {
  return (
    <div className="card">
      <img src={imgUrl} alt="" />
      <div className="infoWrapper">
        <div className="titleContent">
          <div className="restaurant">Restaurant</div>
          <h3>{title}</h3>
          <a href={siteUrl} target="_blank" rel="noopener noreferrer">
            {siteUrl.replace("http://", "").replace("https://", "")}
          </a>
        </div>
        {rating === 3 ? (
          <div className="ratingContent">
            <Image src={logoForkBlue} width={60} height={60} alt="" />
          </div>
        ) : rating === 1 ? (
          <div className="ratingContent">
            <Image src={logoForkRed} width={60} height={60} alt="" />
          </div>
        ) : null}
      </div>
      <Link className="callToAction" href="/restaurants/le-saint-marc">
        Découvrir
      </Link>
    </div>
  );
}
