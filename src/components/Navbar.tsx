"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useLanguageStore } from "@/store/language";

export function Navbar() {
  const { t } = useLanguageStore();
  const pathname = usePathname();
  const hideNav = pathname === "/processing";

  if (hideNav) return null;

  return (
    <nav
      style={{
        background: "rgba(13,11,9,0.85)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(201,169,110,0.12)",
      }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between"
    >
      <Link href="/" style={{ fontFamily: "var(--font-display)" }} className="flex items-center gap-3">
        <div
          style={{
            background: "linear-gradient(135deg, #c9a96e 0%, #a07850 100%)",
            width: 32,
            height: 32,
            borderRadius: 8,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span style={{ color: "#0d0b09", fontSize: 16, fontWeight: 700 }}>H</span>
        </div>
        <span style={{ color: "#f0e8d8", letterSpacing: "0.06em" }} className="text-base hidden sm:block">
          {t("nav.brand")}
        </span>
      </Link>

      <div className="hidden md:flex items-center gap-8">
        <Link
          href="/gallery"
          style={{
            fontFamily: "var(--font-body)",
            color: pathname === "/gallery" ? "#c9a96e" : "#9a8a72",
            letterSpacing: "0.06em",
          }}
          className="text-sm uppercase tracking-widest hover:text-primary transition-colors"
        >
          {t("nav.gallery")}
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <LanguageSwitcher />
        <Link
          href="/upload"
          style={{
            background: "linear-gradient(135deg, #c9a96e 0%, #a07850 100%)",
            color: "#0d0b09",
            fontFamily: "var(--font-body)",
            letterSpacing: "0.06em",
          }}
          className="px-4 py-2 rounded-full text-xs uppercase tracking-widest font-medium transition-opacity hover:opacity-90 hidden sm:block"
        >
          {t("nav.restore")}
        </Link>
      </div>
    </nav>
  );
}
