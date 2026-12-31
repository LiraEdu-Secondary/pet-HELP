import { useState } from "react";
import { Link } from "react-router-dom";
import { petReports } from "../../data/petReports";
import type { PetReport, ReportType } from "../../types/petReports";
import PetCard from "../home/PetCard";
import ChipGroup from "../register/ChipGroup";

type PetListProps = {
  reportType: ReportType;
  title: string;
  subtitle: string;
};

type SpeciesFilter = "all" | PetReport["species"];

const speciesOptions: readonly { value: SpeciesFilter; label: string }[] = [
  { value: "all", label: "Todos" },
  { value: "dog", label: "Cachorro" },
  { value: "cat", label: "Gato" },
  { value: "other", label: "Outros" },
];

export default function PetList({ reportType, title, subtitle }: PetListProps) {
  const [species, setSpecies] = useState<SpeciesFilter>("all");

  const reports = petReports
    .filter((report) => report.reportType === reportType)
    .filter((report) => species === "all" || report.species === species)
    .sort((a, b) => b.eventDate.localeCompare(a.eventDate));

  return (
    <>
      <section className="bg-[#fff7f0] py-8">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-0">
          <nav
            aria-label="Caminho da página"
            className="text-xs text-[#6b7280]"
          >
            <Link to="/" className="hover:text-orange-700">
              Início
            </Link>
            {" / "}
            <span aria-current="page">{title}</span>
          </nav>

          <h1 className="mt-2 text-3xl font-bold text-[#1f2937]">
            {title} em Manaus
          </h1>
          <p className="mt-1 text-sm text-[#6b7280]">{subtitle}</p>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto grid w-full max-w-7xl items-start gap-10 px-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:px-0">
          <aside className="rounded-2xl border border-gray-200 p-6">
            <h2 className="mb-4 font-semibold text-[#1f2937]">Filtros</h2>
            <ChipGroup
              legend="Espécie"
              name="species-filter"
              options={speciesOptions}
              value={species}
              onChange={setSpecies}
            />
          </aside>

          <div>
            <p className="mb-6 font-semibold text-[#1f2937]">
              {reports.length} {reports.length === 1 ? "anúncio" : "anúncios"}
            </p>

            {reports.length === 0 ? (
              <p className="text-sm text-[#6b7280]">
                Nenhum anúncio encontrado aqui.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 xl:grid-cols-3">
                {reports.map((report) => (
                  <PetCard key={report.id} report={report} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
