import React from "react";
import Image from "next/image";
import truffesImg from "@/public/images/truffes.jpg";
import restaurateurPicture from "@/public/images/photo_restaurateur.png";

export default function Recipes() {
  return (
    <section className="recipesSection">
      <h2>La recette du chef ...</h2>
      <div className="recipesWrapper">
        <Image
          className="recipesImg"
          src={truffesImg}
          width={600}
          height={600}
          alt=""
        />
        <article>
          <Image
            className="chefPicture"
            src={restaurateurPicture}
            width={50}
            height={100}
            alt=""
          />
          <h3>Gratin d’oignon à la Truffe blanche</h3>
          <p className="recipes">
            Faire revenir les oignons dans de l’huile olive. <br />
            Déglacer avec le vin blanc et le bouillon de poule pour faire une
            compotée. Egouttez les oignons et vérifiez l’assaisonnement. <br />
            Dans des assiettes creuses mettre les oignons, des copeaux de truffe
            et un filet d’huile de truffe de préférence. <br />
            Faire gratiner sous une salamandre et accompagner d’1oeuf pané bien
            coulant et d’une salade mesclun
          </p>
          <div className="ingredientsWrapper">
            <h4>Ingrédients 4 pers. : </h4>
            <ul>
              <li>
                <p>800g d’oignon</p>
              </li>
              <li>
                <p>4 œufs</p>
              </li>
              <li>
                <p>60g de truffe blanche</p>
              </li>
              <li>
                <p>Huile d’olive - Huile de truffe</p>
              </li>
              <li>
                <p>25cl de vin blanc</p>
              </li>
              <li>
                <p>25cl de bouillon de poule</p>
              </li>
              <li>
                <p>Salade mesclun</p>
              </li>
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}
