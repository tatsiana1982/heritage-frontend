"use client";

import { useEffect, useState, useRef, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion } from "motion/react";
import { useLanguageStore } from "@/store/language";
import { generatePhoto, generateVideo, pollJobStatus, GenerationMode } from "@/lib/api";

export function ProcessingPage() {
  const { t, lang } = useLanguageStore();
  const searchParams = useSearchParams();
  const router = useRouter();
  const mode = (searchParams.get("mode") as GenerationMode) || "photo";
  const jobId = searchParams.get("jobId") || "";
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const started = useRef(false);

  const steps = useMemo(
    () => [t("processing.step1"), t("processing.step2"), t("processing.step3"), t("processing.step4")],
    [t]
  );

  useEffect(() => {
    const paymentToken = sessionStorage.getItem("heritage_paymentToken");
    if (!jobId || !paymentToken) {
      setError(t("errors.paymentRequired"));
      return;
    }
    if (started.current) return;
    started.current = true;

    let cancelled = false;
    let resultId = "";

    const tickProgress = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(p + 1, 92);
        setStep(Math.min(Math.floor((next / 100) * steps.length), steps.length - 1));
        return next;
      });
    }, 400);

    const run = async () => {
      try {
        const gen =
          mode === "video"
            ? await generateVideo(jobId, paymentToken, lang)
            : await generatePhoto(jobId, paymentToken, lang);
        resultId = gen.resultId;

        const poll = async () => {
          if (cancelled) return;
          const status = await pollJobStatus(resultId, lang);

          if (status.status === "completed") {
            clearInterval(tickProgress);
            setProgress(100);
            setStep(steps.length - 1);
            setTimeout(() => router.push(`/result?resultId=${resultId}&mode=${mode}&jobId=${jobId}`), 600);
          } else if (status.status === "failed") {
            clearInterval(tickProgress);
            setError(t("processing.error"));
          } else {
            setTimeout(poll, 2000);
          }
        };

        await poll();
      } catch (e) {
        clearInterval(tickProgress);
        if (!cancelled) setError(e instanceof Error ? e.message : t("processing.error"));
      }
    };

    run();
    return () => {
      cancelled = true;
      clearInterval(tickProgress);
    };
  }, [jobId, mode, lang, router, t, steps]);

  return (
    <div style={{ background: "#0d0b09", minHeight: "100vh" }} className="flex flex-col items-center justify-center px-6 text-center">
      <div className="relative mb-16">
        <div style={{ width: 180, height: 180, background: "radial-gradient(circle at 40% 40%, rgba(201,169,110,0.25) 0%, rgba(107,93,138,0.15) 50%, transparent 100%)", borderRadius: "50%", position: "relative" }}>
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }} style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "1.5px solid transparent", borderTopColor: "#c9a96e", borderRightColor: "rgba(201,169,110,0.3)" }} />
          <motion.div animate={{ rotate: -360 }} transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }} style={{ position: "absolute", inset: 12, borderRadius: "50%", border: "1px solid transparent", borderTopColor: "#8a7ab0", borderLeftColor: "rgba(107,93,138,0.3)" }} />
        </div>
      </div>

      <h1 style={{ fontFamily: "var(--font-display)", color: "#f0e8d8", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 500 }} className="mb-4">{t("processing.title")}</h1>
      <p style={{ color: error ? "#c0392b" : "#9a8a72", fontFamily: "var(--font-body)", fontStyle: "italic" }} className="text-base mb-12">{error || t("processing.sub")}</p>

      {!error && (
        <>
          <div className="w-full max-w-sm mb-8">
            <div style={{ background: "rgba(201,169,110,0.1)", borderRadius: 99, height: 3, overflow: "hidden" }}>
              <motion.div style={{ height: "100%", background: "linear-gradient(90deg, #c9a96e, #8a7ab0)", borderRadius: 99, width: `${progress}%` }} />
            </div>
            <div className="flex justify-between mt-2">
              <span style={{ color: "#9a8a72", fontFamily: "var(--font-body)" }} className="text-xs">{Math.floor(progress)}%</span>
              <span style={{ color: "#c9a96e", fontFamily: "var(--font-body)" }} className="text-xs">{mode === "video" ? t("processing.videoLabel") : t("processing.photoLabel")}</span>
            </div>
          </div>
          <div className="space-y-3 w-full max-w-xs">
            {steps.map((s, i) => (
              <div key={i} className="flex items-center gap-3" style={{ opacity: i <= step ? 1 : 0.25 }}>
                <div style={{ width: 20, height: 20, borderRadius: "50%", background: i < step ? "rgba(201,169,110,0.9)" : i === step ? "rgba(201,169,110,0.2)" : "rgba(201,169,110,0.05)", border: i === step ? "1px solid #c9a96e" : "1px solid rgba(201,169,110,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  {i < step && <span style={{ color: "#0d0b09", fontSize: 10 }}>✓</span>}
                </div>
                <span style={{ color: i <= step ? "#f0e8d8" : "#9a8a72", fontFamily: "var(--font-body)" }} className="text-sm">{s}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
