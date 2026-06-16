"use client";

import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useState, useCallback } from "react";
import { motion } from "motion/react";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import { ShieldCheck, CheckCircle2, Lock, ArrowLeft } from "lucide-react";
import { useLanguageStore } from "@/store/language";
import { paypalLocale } from "@/lib/i18n";
import { createPaymentOrder, capturePayment, GenerationMode } from "@/lib/api";

export function PaymentPage() {
  const { t, lang } = useLanguageStore();
  const searchParams = useSearchParams();
  const router = useRouter();
  const mode = (searchParams.get("mode") as GenerationMode) || "photo";
  const jobId = searchParams.get("jobId") || "";
  const [error, setError] = useState("");

  const isVideo = mode === "video";
  const price = isVideo ? "$5" : "$2";
  const title = isVideo ? t("payment.videoTitle") : t("payment.photoTitle");
  const accent = isVideo ? "#8a7ab0" : "#c9a96e";
  const accentBg = isVideo ? "rgba(107,93,138,0.12)" : "rgba(201,169,110,0.12)";
  const accentBorder = isVideo ? "rgba(107,93,138,0.35)" : "rgba(201,169,110,0.35)";
  const features = isVideo
    ? [t("payment.videoF1"), t("payment.videoF2"), t("payment.videoF3"), t("payment.videoF4")]
    : [t("payment.photoF1"), t("payment.photoF2"), t("payment.photoF3"), t("payment.photoF4")];

  const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || "test";

  const handleCapture = useCallback(
    async (orderId: string) => {
      const result = await capturePayment(jobId, orderId, lang);
      sessionStorage.setItem("heritage_paymentToken", result.paymentToken);
      sessionStorage.setItem("heritage_jobId", jobId);
      sessionStorage.setItem("heritage_mode", mode);
      router.push(`/processing?jobId=${jobId}&mode=${mode}`);
    },
    [jobId, lang, mode, router]
  );

  if (!jobId) {
    return (
      <div className="pt-32 px-6 text-center">
        <p style={{ color: "#9a8a72", fontFamily: "var(--font-body)" }} className="mb-6">{t("payment.missingJob")}</p>
        <Link href="/upload" style={{ color: "#c9a96e" }}>{t("upload.title")}</Link>
      </div>
    );
  }

  return (
    <div style={{ background: "#0d0b09", minHeight: "100vh" }} className="pt-24 pb-20 px-6 flex items-start justify-center">
      <div className="w-full max-w-lg">
        <Link href="/upload" style={{ color: "#9a8a72", fontFamily: "var(--font-body)" }} className="flex items-center gap-2 text-sm mb-10 hover:text-foreground transition-colors">
          <ArrowLeft size={14} /> {t("common.back")}
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <p style={{ color: "#6b5d8a", fontFamily: "var(--font-body)", letterSpacing: "0.15em" }} className="text-xs uppercase mb-4">{t("payment.checkout")}</p>
          <h1 style={{ fontFamily: "var(--font-display)", color: "#f0e8d8", fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 500 }} className="mb-2">{t("payment.title")}</h1>
          <p style={{ color: "#9a8a72", fontFamily: "var(--font-body)" }} className="text-sm">{t("payment.sub")}</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} style={{ background: "#1a1610", border: `1px solid ${accentBorder}` }} className="rounded-2xl overflow-hidden mb-6">
          <div style={{ background: accentBg, borderBottom: `1px solid ${accentBorder}` }} className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p style={{ color: "#9a8a72", fontFamily: "var(--font-body)" }} className="text-xs uppercase tracking-wider mb-1">{title}</p>
                <p style={{ fontFamily: "var(--font-display)", color: "#f0e8d8", fontSize: "2.2rem", fontWeight: 600, lineHeight: 1 }}>{price}</p>
              </div>
              <div style={{ background: accentBg, border: `1px solid ${accentBorder}` }} className="w-14 h-14 rounded-full flex items-center justify-center">
                <span style={{ fontSize: "1.6rem" }}>{isVideo ? "🎬" : "🖼️"}</span>
              </div>
            </div>
          </div>
          <div className="p-6">
            <p style={{ color: "#9a8a72", fontFamily: "var(--font-body)", letterSpacing: "0.1em" }} className="text-xs uppercase mb-4">{t("payment.includes")}</p>
            <ul className="space-y-3 mb-8">
              {features.map((f, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle2 size={15} style={{ color: accent, flexShrink: 0 }} />
                  <span style={{ color: "#f0e8d8", fontFamily: "var(--font-body)" }} className="text-sm">{f}</span>
                </li>
              ))}
            </ul>

            {error && <p style={{ color: "#c0392b", fontFamily: "var(--font-body)" }} className="text-sm mb-4 text-center">{error}</p>}

            <PayPalScriptProvider options={{ clientId, currency: "USD", locale: paypalLocale(lang) }}>
              <PayPalButtons
                style={{ layout: "vertical", color: "blue", shape: "rect", label: "paypal" }}
                createOrder={async () => {
                  try {
                    const result = await createPaymentOrder(jobId, mode, lang);
                    return result.orderId;
                  } catch (e) {
                    setError(e instanceof Error ? e.message : t("payment.error"));
                    throw e;
                  }
                }}
                onApprove={async (data) => {
                  try {
                    if (data.orderID) await handleCapture(data.orderID);
                  } catch (e) {
                    setError(e instanceof Error ? e.message : t("payment.error"));
                  }
                }}
                onError={() => setError(t("payment.error"))}
              />
            </PayPalScriptProvider>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-2">
            <Lock size={13} style={{ color: "#9a8a72" }} />
            <span style={{ color: "#9a8a72", fontFamily: "var(--font-body)" }} className="text-xs">{t("payment.secure")}</span>
          </div>
          <div className="flex items-center gap-6 flex-wrap justify-center">
            {[t("payment.trustSsl"), t("payment.trustPaypal"), t("payment.trustDelivery")].map((label) => (
              <div key={label} className="flex items-center gap-1.5">
                <ShieldCheck size={11} style={{ color: "rgba(201,169,110,0.5)" }} />
                <span style={{ color: "rgba(201,169,110,0.5)", fontFamily: "var(--font-body)" }} className="text-xs">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
