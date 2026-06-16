import { Suspense } from "react";
import { ProcessingPage } from "@/components/ProcessingPage";

export default function Processing() {
  return (
    <Suspense>
      <ProcessingPage />
    </Suspense>
  );
}
