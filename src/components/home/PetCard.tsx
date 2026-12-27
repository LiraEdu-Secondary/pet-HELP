import { cn } from "cn";
import type { PetReport } from "../../types/petReports";
import { Card, CardContent } from "../ui/card";
import { formatDaysAgo } from "../../lib/date";

type PetCardProps = {
  report: PetReport;
};

const speciesLabels = {
  dog: "Cachorro",
  cat: "Gato",
  other: "Pet",
} as const;

const sexLabels = {
  male: "Macho",
  female: "Fêmea",
  unknown: null,
} as const;

export default function PetCard({ report }: PetCardProps) {
  const isLost = report.reportType === "lost";

  const title = report.name ?? speciesLabels[report.species];

  const details = [report.breed ?? report.color, sexLabels[report.sex]]
    .filter(Boolean)
    .join(" · ");

  return (
    <Card className="gap-0 p-0">
      <div className="relative aspect-3/2 bg-[#FFE5D0]">
        <span
          className={cn(
            "absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs text-white",
            isLost ? "bg-orange-500" : "bg-green-600",
          )}
        >
          {isLost ? "Perdido" : "Encontrado"}
        </span>
        <div className="flex h-full items-center justify-center text-sm text-orange-700">
          Foto do pet
        </div>
      </div>
      <CardContent className="flex flex-col gap-1 p-3">
        <h3 className="text-base font-semibold text-slate-800">{title}</h3>
        <p className="text-xs text-slate-500">{details}</p>
        <p className="text-xs text-orange-700">
          {report.neighborhood} · {formatDaysAgo(report.eventDate)}
        </p>
      </CardContent>
    </Card>
  );
}
