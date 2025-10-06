import React from "react";
import { Mail } from "lucide-react";
import picture1 from "@/public/images/vins-du-terroir/picture1.png";
import picture2 from "@/public/images/vins-du-terroir/picture2.png";
import Image from "next/image";

export default function page() {
  return (
    <section className="vinsDuTerroirSection">
      <div className="app">
        <main className="main">
          <div className="main__container">
            {/* Title Section */}
            <div className="title-section">
              <h1 className="title-section__main">
                Des agriculteurs engagés, artisans du vivant !
              </h1>
            </div>

            {/* Content Section */}
            <div className="content">
              {/* Olivier's Portrait and Introduction */}
              <p>
                Derrière chaque bouteille, il y a des femmes et des hommes qui
                cultivent la terre avec passion. Certains exploitent de vastes
                domaines, d’autres quelques hectares, mais tous partagent un
                même engagement : préserver la richesse de leur terroir.
                <br />
                De plus en plus de vignerons varois s’orientent vers une
                viticulture <strong>biologique ou biodynamique</strong>,
                respectueuse des sols, de la biodiversité et du rythme naturel
                des saisons.
                <br />
                Ces vins bio, souvent plus expressifs, traduisent une volonté de
                produire autrement, en harmonie avec la nature.
              </p>
            </div>

            <div className="pictureWrapper">
              <Image
                className="intro__image"
                width={300}
                src={picture1}
                alt="s"
              />

              <Image
                className="intro__image"
                width={300}
                src={picture2}
                alt="s"
              />
            </div>
          </div>
        </main>
      </div>
    </section>
  );
}
