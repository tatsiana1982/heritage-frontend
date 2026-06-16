"use client";

import { Navbar } from "@/components/Navbar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ background: "#0d0b09", minHeight: "100vh", fontFamily: "var(--font-body)" }}>
      <Navbar />
      {children}
    </div>
  );
}
