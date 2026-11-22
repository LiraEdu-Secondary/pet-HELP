import Hero from "../components/home/Hero";
import HomeCallToAction from "../components/home/HomeCallToAction";
import HowItWorksSection from "../components/home/HowItWorksSection";
import RecentlyLostPets from "../components/home/RecentlyLostPets";

export default function Home() {
  return (
    <div>
      <Hero />
      {/*Pets perdidos recentemente*/}
      <RecentlyLostPets />
      {/*Como funciona*/}
      <HowItWorksSection />
      {/*Chamada para registro do pet*/}
      <HomeCallToAction />
    </div>
  );
}
