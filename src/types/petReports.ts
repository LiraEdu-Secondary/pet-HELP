import type { Neighborhood } from "../data/neighborhoods";

export type ReportType = "lost" | "found";

// Formulario sendo preenchido
export type PetReportFormValues = {
  reportType: ReportType;
  name: string;
  species: "" | "dog" | "cat" | "other";
  breed: string;
  color: string;
  size: "" | "small" | "medium" | "large" | "unknown";
  sex: "" | "male" | "female" | "unknown";
  description: string;
  neighborhood: "" | Neighborhood;
  eventDate: string;
  referencePoint: string;
  contactName: string;
  contact: string;
  photos: File[];
};

// Anúncio já publicado
export type PetReport = {
  id: string;
  reportType: ReportType;
  name: string | null;
  species: Exclude<PetReportFormValues["species"], "">;
  breed: string | null;
  color: string;
  size: Exclude<PetReportFormValues["size"], "">;
  sex: Exclude<PetReportFormValues["sex"], "">;
  description: string | null;
  neighborhood: Neighborhood;
  eventDate: string;
  referencePoint: string | null;
  contactName: string;
  contact: string;
  photoUrls: string[];
};
