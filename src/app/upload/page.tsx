import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { UploadPage } from "@/components/UploadPage";

export default function Upload() {
  return (
    <AppShell>
      <Suspense>
        <UploadPage />
      </Suspense>
    </AppShell>
  );
}
