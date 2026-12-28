import PetList from "../components/pets/PetList";

export default function PetsFound() {
  return (
    <PetList
      reportType="found"
      title="Pets encontrados"
      subtitle="Veja se o seu pet está entre eles."
    />
  );
}
