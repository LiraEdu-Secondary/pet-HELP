import { Card } from "../ui/card";

type Step = {
  number: string;
  title: string;
  description: string;
};

export default function HowItWorksStepCard({ step }: { step: Step }) {
  return (
    <Card className="gap-3 rounded-2xl border border-[#F3DFD0] bg-[#FFF7F0] p-6 shadow-none ring-0">
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-500 font-semibold text-white">
        {step.number}
      </span>
      <h3 className="text-lg font-semibold text-[#1F2937]">{step.title}</h3>
      <p className="text-sm leading-relaxed text-[#4B5563]">
        {step.description}
      </p>
    </Card>
  );
}
