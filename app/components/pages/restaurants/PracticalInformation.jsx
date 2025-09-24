import React from "react";
import { Clock, CalendarCheck, ChefHat, Banknote, Baby } from "lucide-react";

export default function PracticalInformation() {
  return (
    <section className="practical-info">
      <h2 className="title">Infos pratiques</h2>
      <ul className="info-list">
        <li>
          <Clock className="icon" />
          <p>
            Ouvert en <strong>saison</strong> midi et soir 7j/7. <br />
            <strong>Hors saison</strong> fermé le mardi.
          </p>
        </li>
        <li>
          <CalendarCheck className="icon" />
          <p>
            Réservation <strong>conseillée</strong>
          </p>
        </li>
        <li>
          <ChefHat className="icon" />
          <p>
            Le Saint Marc organise régulièrement des{" "}
            <strong>ateliers de cuisine</strong>
          </p>
        </li>
        <li>
          <Banknote className="icon" />
          <p>
            Des formules à partir de <strong>15 €</strong>
          </p>
        </li>
        <li>
          <Baby className="icon" />
          <p>
            Menu enfant <strong>12 €</strong>
          </p>
        </li>
      </ul>
    </section>
  );
}
