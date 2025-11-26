import type { Accessibility, Classification, Language } from "./certificate.type";

export type Filter = {
  name: string;
  classification: Classification;
  accessibility: Accessibility;
  language: Language;
};