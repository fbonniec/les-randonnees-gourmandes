import MainSection from "./components/pages/home/MainSection";
import CardSection from "./components/pages/home/CardSection";
import RatingSection from "./components/pages/home/RatingSection";
import WinesSection from "./components/pages/home/WinesSection";
import RadioSection from "./components/pages/home/RadioSection";

export default function Home() {
  return (
    <main>
      <MainSection />
      <CardSection />
      <RatingSection />
      <WinesSection />
      <RadioSection />
    </main>
  );
}
