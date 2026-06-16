import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { ResultPage } from "@/components/ResultPage";

export default function Result() {
  return (
    <AppShell>
      <Suspense>
        <ResultPage />
      </Suspense>
    </AppShell>
  );
}
