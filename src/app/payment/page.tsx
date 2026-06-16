import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { PaymentPage } from "@/components/PaymentPage";

export default function Payment() {
  return (
    <AppShell>
      <Suspense>
        <PaymentPage />
      </Suspense>
    </AppShell>
  );
}
