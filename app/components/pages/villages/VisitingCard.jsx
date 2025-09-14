import React from "react";

export default function VisitingCard({ title, siteUrl, imgUrl }) {
  return (
    <div className="visitingCard">
      <a target="_blank" href={siteUrl}>
        <img src={imgUrl} alt="" />
        <h3>{title}</h3>
      </a>
    </div>
  );
}
