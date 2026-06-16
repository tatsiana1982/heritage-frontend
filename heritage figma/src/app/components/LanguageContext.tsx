import { createContext, useContext, useState, ReactNode } from "react";
import { Lang, t, TKeys } from "./translations";

interface LangContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  tr: (key: TKeys) => string;
}

const LangContext = createContext<LangContextType>({
  lang: "en",
  setLang: () => {},
  tr: (k) => k,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const tr = (key: TKeys): string => t[lang][key] as string;
  return (
    <LangContext.Provider value={{ lang, setLang, tr }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
