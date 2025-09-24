import React from "react";
import { Mail } from "lucide-react";
import olivierPicture from "@/public/images/olivier-urcun.png";
import Image from "next/image";

export default function page() {
  return (
    <section className="aboutSection">
      <div className="app">
        <main className="main">
          <div className="main__container">
            {/* Title Section */}
            <div className="title-section">
              <h1 className="title-section__main">A propos</h1>
              <h2 className="title-section__subtitle">
                Derrière ce guide de randonnée gourmande
              </h2>
            </div>

            {/* Content Section */}
            <div className="content">
              {/* Olivier's Portrait and Introduction */}
              <div className="intro">
                <div className="intro__portrait">
                  <Image
                    className="intro__image"
                    src={olivierPicture}
                    width={180}
                    height={180}
                    alt="s"
                  />
                </div>
                <div className="intro__text">
                  <p className="intro__paragraph intro__paragraph--large">
                    Derrière ce guide de randonnée gourmande, il y a une
                    passion, une histoire, et surtout un homme :
                    <strong className="intro__name"> Olivier URCUN</strong>,
                    varois de naissance et amoureux inconditionnel de sa région.
                  </p>
                  <p className="intro__paragraph">
                    Depuis plus de 10 ans, Olivier sillonne les sentiers du Var,
                    à la rencontre des villages perchés, des artisans du goût,
                    des vignerons passionnés et des chefs inspirés. Ce guide est
                    né de son envie de partager les trésors cachés de sa terre
                    natale — non seulement ses paysages, mais aussi ses saveurs.
                  </p>
                </div>
              </div>

              {/* Quote Section */}
              <div className="quote">
                <blockquote className="quote__text">
                  “Le Var, c’est plus qu’un décor : C’est une table, une
                  mémoire, une émotion. Je veux que chaque visiteur reparte avec
                  un souvenir à savourer.”
                </blockquote>
              </div>

              {/* Contact Information */}
              <div className="contact">
                <div className="contact__content">
                  <p className="contact__title">
                    Olivier toujours prêt à vous guider !
                  </p>
                  <div className="contact__email">
                    <Mail className="contact__icon" />
                    <a
                      href="mailto:varrandonneegourmande@orange.fr"
                      className="contact__link"
                    >
                      varrandonneegourmande@orange.fr
                    </a>
                  </div>
                </div>
              </div>

              {/* Closing Section */}
              <div className="closing">
                <p className="closing__text">
                  Chaque itinéraire proposé est une invitation à prendre le
                  temps, à découvrir autrement, à goûter local. Que ce soit une
                  balade entre les oliviers, une halte dans une auberge
                  familiale ou une recette transmise par un chef du cru, tout
                  ici est pensé pour éveiller les sens et nourrir la curiosité.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </section>
  );
}
