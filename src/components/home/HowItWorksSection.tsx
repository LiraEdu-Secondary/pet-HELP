import HowItWorksStepCard from "./HowItWorksStepCard";

export default function HowItWorksSection() {
  const steps = [
    {
      number: "1",
      title: "Cadastre o pet",
      description:
        "Informe foto, características e o local onde foi visto pela última vez.",
    },
    {
      number: "2",
      title: "Compartilhe com a região",
      description:
        "O alerta aparece para pessoas próximas e pode ser divulgado nas redes.",
    },
    {
      number: "3",
      title: "Receba contatos",
      description:
        "Quem encontrar o pet fala direto com você, sem intermediários.",
    },
  ];

  return (
    <section className="py-12">
      <div className="flex flex-col gap-1 mx-auto w-full max-w-7xl px-6 lg:px-1">
        <h2 className="text-3xl font-bold text-[#1F2937]">Como funciona</h2>
        <p className="text-sm text-[#6B7280]">
          Três passos simples para reunir pets e famílias.
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-5">
          {steps.map((step) => (
            <HowItWorksStepCard key={step.number} step={step} />
          ))}
        </div>
      </div>
    </section>
  );
}
