import type { Accessibility, Classification, Language } from "./certificate.type";

export type Filter = {
  classification: Classification;
  accessibility: Accessibility;
  language: Language;
};