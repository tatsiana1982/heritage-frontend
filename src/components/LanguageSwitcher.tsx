"use client";

import { useState } from "react";
import { Globe } from "lucide-react";
import { useLanguageStore } from "@/store/language";
import { Lang } from "@/lib/i18n";

export function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguageStore();
  const [open, setOpen] = useState(false);

  const langLabels: Record<Lang, string> = {
    en: t("common.languages.en"),
    ru: t("common.languages.ru"),
  };

  return (
    <>
      <div className="hidden sm:flex items-center gap-0 rounded-full border border-[rgba(201,169,110,0.3)] overflow-hidden">
        {(["en", "ru"] as Lang[]).map((l) => (
          <button
            key={l}
            onClick={() => setLang(l)}
            style={{
              fontFamily: "var(--font-body)",
              letterSpacing: "0.08em",
              background: lang === l ? "rgba(201,169,110,0.15)" : "transparent",
              color: lang === l ? "#c9a96e" : "#9a8a72",
              borderRight: l === "en" ? "1px solid rgba(201,169,110,0.3)" : "none",
            }}
            className="px-3 py-1 text-xs uppercase transition-all duration-200"
          >
            {l.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="sm:hidden relative">
        <button
          onClick={() => setOpen(!open)}
          style={{ color: "#c9a96e" }}
          className="p-1.5 rounded-full border border-[rgba(201,169,110,0.3)]"
        >
          <Globe size={15} />
        </button>
        {open && (
          <div
            style={{ background: "#1a1610", border: "1px solid rgba(201,169,110,0.25)" }}
            className="absolute right-0 top-9 rounded-lg overflow-hidden shadow-xl z-50"
          >
            {(["en", "ru"] as Lang[]).map((l) => (
              <button
                key={l}
                onClick={() => {
                  setLang(l);
                  setOpen(false);
                }}
                style={{
                  fontFamily: "var(--font-body)",
                  color: lang === l ? "#c9a96e" : "#9a8a72",
                  background: lang === l ? "rgba(201,169,110,0.1)" : "transparent",
                }}
                className="block w-full text-left px-5 py-2.5 text-sm uppercase tracking-widest"
              >
                {langLabels[l]}
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
