import React from "react";
import Banner from "@/app/components/pages/villages/Banner";
import RecommendedRestaurant from "@/app/components/pages/villages/RecommendedRestaurant";
import VisitingSection from "@/app/components/pages/villages/VisitingSection";

export default function page() {
  return (
    <main>
      <Banner />
      <VisitingSection />
      <RecommendedRestaurant />
    </main>
  );
}
