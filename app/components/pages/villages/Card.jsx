import React from "react";
import Link from "next/link";
import Image from "next/image";
import gourmetLogo from "@/public/images/gourmetLogo.png";
export default function Card({ title, imgUrl, rating, siteUrl }) {
  return (
    <div className="card">
      <img src={imgUrl} alt="" />
      <div className="infoWrapper">
        <div className="titleContent">
          <h3>{title}</h3>
          <a href={siteUrl}>{siteUrl}</a>
        </div>
        {rating === 3 ? (
          <div className="ratingContent">
            <Image src={gourmetLogo} width={60} height={60} alt="" />
          </div>
        ) : null}
      </div>
      <Link className="callToAction" href="/restaurants/le-saint-marc">
        Decouvrir
      </Link>
    </div>
  );
}
