import { Link } from "react-router-dom";

export default function HomeCallToAction() {
  return (
    <section className="py-12">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-0">
        <div className="flex flex-col gap-5 rounded-2xl bg-orange-500 px-6 py-8 text-white sm:flex-row sm:items-center sm:justify-between sm:px-9">
          <div>
            <h2 className="text-xl font-bold sm:text-2xl">
              Perdeu ou encontrou um pet?
            </h2>
            <p className="text-sm text-white/90">
              Cada minuto conta. Cadastre agora e avise quem está por perto.
            </p>
          </div>

          <Link
            to="/register"
            className="inline-flex w-full items-center justify-center rounded-lg bg-[#1F2937] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[#374151] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-fit"
          >
            Cadastrar pet agora
          </Link>
        </div>
      </div>
    </section>
  );
}