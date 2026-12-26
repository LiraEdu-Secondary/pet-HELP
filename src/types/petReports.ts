export type ReportType = "lost" | "found";

export type PetReportFormValues = {
  reportType: ReportType;
  name: string;
  species: "" | "dog" | "cat" | "other";
  breed: string;
  color: string;
  size: "" | "small" | "medium" | "large";
  sex: "" | "male" | "female" | "unknown";
  description: string;
  city: string;
  eventDate: string;
  referencePoint: string;
  contactName: string;
  contact: string;
  photos: File[];
};
