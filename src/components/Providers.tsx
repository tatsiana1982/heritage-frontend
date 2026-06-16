"use client";

import { useEffect } from "react";
import { useLanguageStore } from "@/store/language";

export function Providers({ children }: { children: React.ReactNode }) {
  const hydrate = useLanguageStore((s) => s.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return <>{children}</>;
}
