import React from "react";
import PhototequeComponent from "./PhototequeComponent";

export default function Phototeque() {
  return (
    <section className="phototequeSection">
      <h2>Galerie</h2>

      <div className="phototequeWrapper">
        <PhototequeComponent />
      </div>
    </section>
  );
}
