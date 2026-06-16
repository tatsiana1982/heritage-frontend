import en from "../../i18n/en.json";
import ru from "../../i18n/ru.json";

export type Lang = "en" | "ru";

const translations = { en, ru } as const;

type NestedKeyOf<T, Prefix extends string = ""> = T extends object
  ? {
      [K in keyof T & string]: T[K] extends object
        ? NestedKeyOf<T[K], Prefix extends "" ? K : `${Prefix}.${K}`>
        : Prefix extends ""
          ? K
          : `${Prefix}.${K}`;
    }[keyof T & string]
  : never;

export type TranslationKey = NestedKeyOf<typeof en>;

function getNestedValue(obj: Record<string, unknown>, path: string): string {
  const parts = path.split(".");
  let current: unknown = obj;
  for (const part of parts) {
    if (current && typeof current === "object" && part in current) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return path;
    }
  }
  return typeof current === "string" ? current : path;
}

export function translate(lang: Lang, key: TranslationKey): string {
  return getNestedValue(translations[lang] as Record<string, unknown>, key);
}

export function paypalLocale(lang: Lang): string {
  return lang === "ru" ? "ru_RU" : "en_US";
}
