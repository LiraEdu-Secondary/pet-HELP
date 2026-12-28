import { Link } from "react-router-dom";
import { petReports } from "../../data/petReports";
import type { ReportType } from "../../types/petReports";
import PetCard from "../home/PetCard";

type PetListProps = {
  reportType: ReportType;
  title: string;
  subtitle: string;
};

export default function PetList({ reportType, title, subtitle }: PetListProps) {
  const reports = petReports
    .filter((report) => report.reportType === reportType)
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
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-0">
          <p className="mb-6 font-semibold text-[#1f2937]">
            {reports.length} {reports.length === 1 ? "anúncio" : "anúncios"}
          </p>

          {reports.length === 0 ? (
            <p className="text-sm text-[#6B7280]">
              Nenhum anúncio por aqui ainda.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {reports.map((report) => (
                <PetCard key={report.id} report={report} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
