import { useState, type SubmitEvent } from "react";
import type { PetReportFormValues } from "../types/petReports";
import { neighborhoodsOptions } from "../data/neighborhoods";
import { Card } from "../components/ui/card";
import TextField from "../components/register/TextField";
import ChipGroup from "../components/register/ChipGroup";
import SelectField from "../components/register/SelectField";
import TextAreaField from "../components/register/TextAreaField";
import Stepper from "../components/register/Stepper";
import StepActions from "../components/register/StepActions";
import SummaryItem from "../components/register/SummaryItem";
import TipsCard from "../components/register/TipsCard";

const initialPetReport: PetReportFormValues = {
  reportType: "lost",
  name: "",
  species: "",
  breed: "",
  color: "",
  size: "",
  sex: "",
  description: "",
  neighborhood: "",
  eventDate: "",
  referencePoint: "",
  contactName: "",
  contact: "",
  photos: [],
};

type Step = 1 | 2 | 3;

const steps = ["Dados do pet", "Localização", "Contato"] as const;

export default function RegisterPetPage() {
  const [formData, setFormData] =
    useState<PetReportFormValues>(initialPetReport);

  const [currentStep, setCurrentStep] = useState<Step>(1);

  function updateField<K extends keyof PetReportFormValues>(
    field: K,
    value: PetReportFormValues[K],
  ) {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (currentStep < steps.length) {
      setCurrentStep((step) => (step + 1) as Step);
      return;
    }

    // Publicar alerta
  }

  function handleBack() {
    setCurrentStep((step) => (step - 1) as Step);
  }

  const isLost = formData.reportType === "lost";

  const sizeOptions = [
    { value: "small", label: "Pequeno" },
    { value: "medium", label: "Médio" },
    { value: "large", label: "Grande" },
    { value: "unknown", label: "Não sei" },
  ] as const;

  const sexOptions = [
    { value: "male", label: "Macho" },
    { value: "female", label: "Fêmea" },
    { value: "unknown", label: "Não sei" },
  ] as const;

  const speciesOptions = [
    { value: "dog", label: "Cachorro" },
    { value: "cat", label: "Gato" },
    { value: "other", label: "Outro" },
  ] as const;

  const speciesLabel = speciesOptions.find(
    (option) => option.value === formData.species,
  )?.label;

  const sizeLabel =
    formData.size === "unknown"
      ? undefined
      : sizeOptions.find((option) => option.value === formData.size)?.label;

  const sexLabel =
    formData.sex === "unknown"
      ? undefined
      : sexOptions.find((option) => option.value === formData.sex)?.label;

  const petSummary = [formData.name, speciesLabel, formData.breed]
    .filter(Boolean)
    .join(" · ");

  const traitsSummary = [
    formData.color,
    sizeLabel && `Porte ${sizeLabel.toLowerCase()}`,
    sexLabel,
  ]
    .filter(Boolean)
    .join(" · ");

  const formattedEventDate = formData.eventDate.split("-").reverse().join("/");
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

          <Stepper steps={steps} currentStep={currentStep} />
        </div>
      </section>

      {/*Formulario e dicas*/}
      <section className="bg-white py-8">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-6 px-6 lg:grid-cols-[minmax(0,2fr)_minmax(16rem,1fr)] lg:px-0">
          <Card>
            <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
              {currentStep === 1 && (
                <>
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
                          Encontrei um pet
                        </span>
                      </label>
                    </div>
                  </fieldset>

                  <h2 className="text-lg font-bold text-[#1F2937] mx-4">
                    Dados do pet
                  </h2>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 px-4">
                    <TextField
                      id="pet-name"
                      label="Nome do pet"
                      value={formData.name}
                      onChange={(value) => updateField("name", value)}
                      placeholder="Ex.: Thor"
                      required={isLost}
                      optional={!isLost}
                    />

                    <SelectField
                      id="species"
                      label="Tipo de animal"
                      value={formData.species}
                      options={speciesOptions}
                      onChange={(value) => updateField("species", value)}
                      required
                    />

                    <TextField
                      id="breed"
                      label="Raça"
                      value={formData.breed}
                      onChange={(value) => updateField("breed", value)}
                      placeholder="Ex.: Golden Retriever"
                      required={isLost}
                      optional={!isLost}
                    />

                    <TextField
                      id="color"
                      label="Cor predominante"
                      value={formData.color}
                      onChange={(value) => updateField("color", value)}
                      placeholder="Ex.: Caramelo"
                      required
                    />

                    {/*chips porte e sexo*/}
                    <div className="flex flex-col gap-3">
                      <ChipGroup
                        legend="Porte"
                        name="size"
                        options={sizeOptions}
                        value={formData.size}
                        onChange={(value) => updateField("size", value)}
                        required
                      />

                      <ChipGroup
                        legend="Sexo"
                        name="sex"
                        options={sexOptions}
                        value={formData.sex}
                        onChange={(value) => updateField("sex", value)}
                        required
                        />
                    </div>
                  </div>

                  <div className="px-4">
                    <TextAreaField
                      id="description"
                      label="Descrição"
                      value={formData.description}
                      onChange={(value) => updateField("description", value)}
                      placeholder="Conte detalhes importantes: coleira, comportamento, marcas…"
                      maxLength={500}
                      optional
                    />
                  </div>
                </>
              )}

              {currentStep === 2 && (
                <>
                  <h2 className="mx-4 text-lg font-bold text-[#1f2937]">
                    Localização
                  </h2>

                  <div className="grid grid-cols-1 gap-4 px-4 sm:grid-cols-2">
                    <SelectField
                      id="neighborhood"
                      label="Bairro (Manaus)"
                      value={formData.neighborhood}
                      options={neighborhoodsOptions}
                      onChange={(value) => updateField("neighborhood", value)}
                      placeholder="Selecione o bairro"
                      required
                    />

                    <TextField
                      id="event-date"
                      label={
                        isLost
                          ? "Data do desaparecimento"
                          : "Data em que foi encontrado"
                      }
                      type="date"
                      value={formData.eventDate}
                      onChange={(value) => updateField("eventDate", value)}
                      required
                    />
                  </div>

                  <div className="px-4">
                    <TextAreaField
                      id="reference-point"
                      label="Ponto de referência"
                      value={formData.referencePoint}
                      onChange={(value) => updateField("referencePoint", value)}
                      placeholder="Ex.: perto da praça, em frente à padaria..."
                      maxLength={200}
                      rows={3}
                      optional
                    />
                  </div>
                </>
              )}

              {currentStep === 3 && (
                <>
                  <h2 className="mx-4 text-lg font-bold text-[#1f2937]">
                    Contato
                  </h2>

                  <div className="grid grid-cols-1 gap-4 px-4 sm:grid-cols-2">
                    <TextField
                      id="contact-name"
                      label="Seu nome"
                      value={formData.contactName}
                      onChange={(value) => updateField("contactName", value)}
                      placeholder="Ex.: Maria Silva"
                      required
                    />

                    <TextField
                      id="contact"
                      label="WhatsApp ou telefone"
                      type="tel"
                      value={formData.contact}
                      onChange={(value) => updateField("contact", value)}
                      placeholder="(92) 99999-9999"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-4 px-4">
                    <h3 className="text-[17px] font-semibold text-[#1f2937]">
                      Confira antes de publicar
                    </h3>

                    <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <SummaryItem label="Pet" value={petSummary} />

                      <SummaryItem
                        label="Características"
                        value={traitsSummary}
                      />

                      <SummaryItem
                        label="Localização"
                        value={`${formData.neighborhood}, Manaus`}
                      />

                      <SummaryItem
                        label={
                          isLost
                            ? "Data do desaparecimento"
                            : "Data em que foi encontrado"
                        }
                        value={formattedEventDate}
                      />
                    </dl>
                  </div>
                </>
              )}

              <div className="px-4">
                <StepActions
                  isFirstStep={currentStep === 1}
                  isLastStep={currentStep === steps.length}
                  onBack={handleBack}
                />
              </div>
            </form>
          </Card>

          <aside>
            <TipsCard />
          </aside>
        </div>
      </section>
    </>
  );
}
