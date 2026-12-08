import { useState } from "react";
import type { PetReportFormValues } from "../types/petReports";
import { Card } from "../components/ui/card";
import { ChipGroup } from "../components/register/ChipGroup";

const initialPetReport: PetReportFormValues = {
  reportType: "lost",
  name: "",
  species: "",
  breed: "",
  color: "",
  size: "",
  sex: "",
  description: "",
  city: "",
  eventDate: "",
  contact: "",
  photos: [],
};

export default function RegisterPetPage() {
  const [formData, setFormData] =
    useState<PetReportFormValues>(initialPetReport);

  function updateField<K extends keyof PetReportFormValues>(
    field: K,
    value: PetReportFormValues[K],
  ) {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));
  }

  const sizeOptions = [
    { value: "small", label: "Pequeno" },
    { value: "medium", label: "Médio" },
    { value: "large", label: "Grande" },
  ] as const;

  const sexOptions = [
    { value: "male", label: "Macho" },
    { value: "female", label: "Fêmea" },
    { value: "unknown", label: "Não sei" },
  ] as const;

  return (
    <>
      {/*Faixa superior*/}
      <section className="bg-[#FFF7F0] py-8">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-1">
          {/*Título, subtítulo e stepper*/}
          <h1 className="text-3xl font-bold text-[#1F2937]">Cadastrar pet</h1>
          <p className="mt-1 text-sm text-[#6B7280]">
            Preencha as informações para publicar o alerta. Leva menos de 3
            minutos.
          </p>

          <ol className="mt-4 flex flex-wrap items-center gap-3 text-sm">
            <li
              aria-current="step"
              className="flex items-center gap-2 font-medium"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-500 text-white">
                1
              </span>
              Dados do pet
            </li>
            <li className="flex items-center gap-2 text-[#6B7280]">
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#E8CDBA]">
                2
              </span>
              Localização
            </li>
            <li className="flex items-center gap-2 text-[#6B7280]">
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#E8CDBA]">
                3
              </span>
              Contato
            </li>
          </ol>
        </div>
      </section>

      {/*Formulario e dicas*/}
      <section className="bg-white py-8">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-6 px-6 lg:grid-cols-[minmax(0,2fr)_minmax(16rem,1fr)] lg:px-0">
          <Card>
            <form
              className="flex flex-col gap-5"
              onSubmit={(event) => event.preventDefault()}
            >
              <fieldset className="mx-auto w-full max-w-3xl">
                <legend className="sr-only">Tipo de anúncio</legend>

                <div className="grid w-full grid-cols-2 rounded-xl bg-gray-100 p-1">
                  <label className="cursor-pointer">
                    <input
                      className="peer sr-only"
                      type="radio"
                      name="reportType"
                      checked={formData.reportType === "lost"}
                      onChange={() => updateField("reportType", "lost")}
                    />
                    <span className="flex justify-center rounded-md px-3 py-2 text-sm text-gray-600 peer-checked:bg-white peer-checked:text-orange-700 peer-checked:shadow-sm">
                      Perdi meu pet
                    </span>
                  </label>

                  <label className="cursor-pointer">
                    <input
                      className="peer sr-only"
                      type="radio"
                      name="reportType"
                      checked={formData.reportType === "found"}
                      onChange={() => updateField("reportType", "found")}
                    />
                    <span className="flex justify-center rounded-md px-3 py-2 text-sm text-gray-600 peer-checked:bg-white peer-checked:text-orange-700 peer-checked:shadow-sm">
                      Encontrei meu pet
                    </span>
                  </label>
                </div>
              </fieldset>

              <h2 className="text-lg font-bold text-[#1F2937] mx-4">
                Dados do pet
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 px-4">
                <div>
                  <label htmlFor="pet-name" className="text-sm">
                    Nome do pet
                  </label>
                  <input
                    id="pet-name"
                    value={formData.name}
                    onChange={(event) =>
                      updateField("name", event.target.value)
                    }
                    placeholder="Ex.: Thor"
                    required
                    className="mt-1 h-10 w-full  rounded-lg border border-gray-200 px-3 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="species" className="text-sm">
                    Tipo de animal
                  </label>
                  <select
                    id="species"
                    value={formData.species}
                    onChange={(event) =>
                      updateField(
                        "species",
                        event.target.value as PetReportFormValues["species"],
                      )
                    }
                    required
                    className="mt-1 h-10 w-full rounded-lg border border-gray-200 px-3 text-sm"
                  >
                    <option value="">Selecione</option>
                    <option value="dog">Cachorro</option>
                    <option value="cat">Gato</option>
                    <option value="other">Outro</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="breed" className="text-sm">
                    Raça
                  </label>
                  <input
                    id="breed"
                    value={formData.breed}
                    onChange={(event) =>
                      updateField("breed", event.target.value)
                    }
                    placeholder="Ex.: Golden Retriever"
                    required
                    className="mt-1 h-10 w-full  rounded-lg border border-gray-200 px-3 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="color" className="text-sm">
                    Cor predominante
                  </label>
                  <input
                    id="color"
                    value={formData.color}
                    onChange={(event) =>
                      updateField("color", event.target.value)
                    }
                    placeholder="Ex.: Dourado"
                    required
                    className="mt-1 h-10 w-full  rounded-lg border border-gray-200 px-3 text-sm"
                  />
                </div>

                {/*chips porte e sexo*/}
                <div className="flex flex-col gap-3">
                  <ChipGroup
                    legend="Porte"
                    name="size"
                    options={sizeOptions}
                    value={formData.size}
                    onChange={(value) => updateField("size", value)}
                  />

                  <ChipGroup
                    legend="Sexo"
                    name="sex"
                    options={sexOptions}
                    value={formData.sex}
                    onChange={(value) => updateField("sex", value)}
                  />
                </div>
              </div>
              <div className="px-4">
                <label
                  htmlFor="description"
                  className="text-sm font-medium text-[#374151]"
                >
                  Descrição <span className="text-gray-400">(opcional)</span>
                </label>
                <textarea
                  id="description"
                  value={formData.description}
                  onChange={(event) =>
                    updateField("description", event.target.value)
                  }
                  placeholder="Conte detalhes importantes: coleira, comportamento, marcas…"
                  maxLength={500}
                  className="mt-2 h-23.5 w-full resize-none rounded-[10px]  border border-[#D1D5DB] px-4 py-3.5 text-[15px]"
                />
              </div>
            </form>
          </Card>

          <aside>
            <Card className="gap-4 rounded-2xl bg-[#FFF7F0]">
              <h2 className="font-semibold text-[#1f2937]">
                Dicas para um bom anúncio
              </h2>
            </Card>
          </aside>
        </div>
      </section>
    </>
  );
}
