import React from "react";
import { Clock, CalendarCheck, ChefHat } from "lucide-react";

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
      </ul>
    </section>
  );
}
