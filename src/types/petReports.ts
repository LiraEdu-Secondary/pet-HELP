import type { Neighborhood } from "../data/neighborhoods";

export type ReportType = "lost" | "found";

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
