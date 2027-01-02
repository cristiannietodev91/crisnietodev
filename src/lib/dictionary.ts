import type { Locale } from "./locale";
import { DEFAULT_LOCALE, isLocale } from "./locale";
import en from "@/messages/en.json";
import es from "@/messages/es.json";

export type Messages = typeof en;

const dictionaries: Record<Locale, Messages> = {
  en,
  es,
};

export function getDictionary(locale: string): Messages {
  if (isLocale(locale)) {
    return dictionaries[locale];
  }
  return dictionaries[DEFAULT_LOCALE];
}
