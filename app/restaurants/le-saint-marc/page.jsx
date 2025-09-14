import React from "react";
import Banner from "@/app/components/pages/restaurants/Banner";
import Recipes from "@/app/components/pages/restaurants/Recipes";
import Suggestions from "@/app/components/pages/restaurants/Suggestions";
import Informations from "@/app/components/pages/restaurants/Informations";
import Phototeque from "@/app/components/pages/restaurants/Phototeque";

export default function page() {
  return (
    <section>
      <Banner />
      <Recipes />
      <Suggestions />
      <Phototeque />
    </section>
  );
}
