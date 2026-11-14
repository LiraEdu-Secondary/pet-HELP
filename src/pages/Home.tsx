import Hero from "../components/home/Hero";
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
    </div>
  );
}
