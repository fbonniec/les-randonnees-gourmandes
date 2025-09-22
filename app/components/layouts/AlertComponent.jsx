"use client";
import React, { useEffect, useState } from "react";

export default function AlertComponent() {
  const [isClose, setIsClose] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setIsClose(true);
      console.log("totto");
    }, 3000);
  }, []);
  return (
    <div className={`alertWrapper ${isClose && "hidden"}`}>
      <div className="content">
        <div className="infoWrapper">i</div>
        <p>
          Mise en ligne complète le 30 mai 2026 accompagnée de notre magazine
          disponible gratuitement dans les offices de tourisme du var et nos
          partenaires annonceurs.
        </p>
      </div>
      <div
        onClick={() => {
          setIsClose(true);
        }}
        className="closeBtn"
      >
        X
      </div>
    </div>
  );
}
