import { Card } from "../ui/card";

const tips = [
  "Use fotos nítidas, de frente e de corpo inteiro.",
  "Descreva marcas, cicatrizes e itens como coleira ou roupinha.",
  "Informe o local exato onde o pet foi visto pela última vez.",
  "Mantenha o contato atualizado para receber avisos rápido.",
];

export default function TipsCard() {
  return (
    <Card className="gap-[18px] rounded-3xl bg-[#fff7f0] px-8 pt-8 pb-9 ring-[#f1e4d8]">
      <h2 className="text-xl font-bold text-[#1f2937]">
        Dicas para um bom anúncio
      </h2>
      <ul className="flex flex-col gap-[18px]">
        {tips.map((tip) => (
          <li key={tip} className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="mt-1.5 size-2.5 shrink-0 rounded-full bg-orange-500"
            ></span>
            <span className="text-[15px] leading-normal text-[#4b5563]">
              {tip}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
