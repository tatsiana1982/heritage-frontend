"use client";

import { create } from "zustand";
import Cookies from "js-cookie";
import { Lang, translate, TranslationKey } from "@/lib/i18n";

const COOKIE_KEY = "heritage_lang";

interface LanguageState {
  lang: Lang;
  hydrated: boolean;
  setLang: (lang: Lang) => void;
  hydrate: () => void;
  t: (key: TranslationKey) => string;
}

export const useLanguageStore = create<LanguageState>((set, get) => ({
  lang: "en",
  hydrated: false,
  setLang: (lang) => {
    Cookies.set(COOKIE_KEY, lang, { expires: 365, sameSite: "lax" });
    set({ lang });
  },
  hydrate: () => {
    const saved = Cookies.get(COOKIE_KEY) as Lang | undefined;
    if (saved === "en" || saved === "ru") {
      set({ lang: saved, hydrated: true });
    } else {
      set({ hydrated: true });
    }
  },
  t: (key) => translate(get().lang, key),
}));
