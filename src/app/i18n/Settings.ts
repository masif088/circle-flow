export const fallbackLng = "en";

export const languages = [fallbackLng,"fr", "es", "pt", "ae", "cn", "de"];

export const defaultNS = "translation";

export function getOptions(ns = defaultNS) {
  return {
    supportedLngs: languages,
    fallbackLng,
    defaultNS,
    ns,
  };
}
