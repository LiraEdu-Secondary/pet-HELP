import PetList from "../components/pets/PetList";

export default function PetsLost() {
  return (
    <PetList
      reportType="lost"
      title="Pets perdidos"
      subtitle="Veja se você reconhece algum deles."
    />
  );
}
