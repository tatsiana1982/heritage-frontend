"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { Download, Share2, RotateCcw, Sparkles } from "lucide-react";
import { useLanguageStore } from "@/store/language";
import { downloadUrl, GenerationMode } from "@/lib/api";
import { EXAMPLE_ASSETS } from "@/lib/examples";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export function ResultPage() {
  const { t, lang } = useLanguageStore();
  const searchParams = useSearchParams();
  const mode = (searchParams.get("mode") as GenerationMode) || "photo";
  const resultId = searchParams.get("resultId") || "";
  const jobId = searchParams.get("jobId") || "";
  const [view, setView] = useState<"after" | "before">("after");
  const [shared, setShared] = useState(false);
  const [beforeUrl, setBeforeUrl] = useState("");
  const [afterUrl, setAfterUrl] = useState("");
  const [videoAspect, setVideoAspect] = useState<"9/16" | "16/9">("16/9");

  useEffect(() => {
    const stored = sessionStorage.getItem("heritage_videoAspect");
    if (stored === "9:16") setVideoAspect("9/16");
    else if (stored === "16:9") setVideoAspect("16/9");
  }, []);

  useEffect(() => {
    if (resultId) {
      setAfterUrl(`${API_URL}/download/${resultId}?lang=${lang}`);
      if (jobId) {
        setBeforeUrl(`${API_URL}/preview/${jobId}/original?lang=${lang}`);
      }
    }
  }, [resultId, jobId, lang]);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setShared(true);
    setTimeout(() => setShared(false), 2500);
  };

  const handleDownload = () => {
    window.open(downloadUrl(resultId, lang), "_blank");
  };

  const fallbackBefore = EXAMPLE_ASSETS.cracked.before;
  const fallbackAfter = EXAMPLE_ASSETS.cracked.after;
  const videoPreview = EXAMPLE_ASSETS.couple.preview;

  return (
    <div style={{ background: "#0d0b09", minHeight: "100vh" }} className="pt-24 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div style={{ background: "rgba(201,169,110,0.15)", border: "1px solid rgba(201,169,110,0.3)" }} className="flex items-center gap-2 px-4 py-2 rounded-full">
              <Sparkles size={13} style={{ color: "#c9a96e" }} />
              <span style={{ color: "#c9a96e", fontFamily: "var(--font-body)", letterSpacing: "0.1em", fontSize: "0.75rem" }}>{t("common.aiNote")}</span>
            </div>
          </div>
          <h1 style={{ fontFamily: "var(--font-display)", color: "#f0e8d8", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 500 }} className="mb-3">{t("result.title")}</h1>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15 }} className="flex flex-col lg:flex-row gap-8 items-start">
          <div className="flex-1">
            {mode === "video" ? (
              <div className="relative rounded-2xl overflow-hidden mx-auto" style={{ maxWidth: videoAspect === "9/16" ? 420 : 720, aspectRatio: videoAspect, background: "#1a1610" }}>
                {afterUrl ? (
                  <video src={afterUrl} controls className="w-full h-full object-contain" poster={videoPreview} />
                ) : (
                  <Image src={videoPreview} alt="" fill className="object-contain" />
                )}
                <div className="absolute bottom-6 left-6 pointer-events-none">
                  <p style={{ color: "#f0e8d8", fontFamily: "var(--font-display)", fontStyle: "italic" }} className="text-sm">{t("result.videoCaption")}</p>
                </div>
              </div>
            ) : (
              <div className="relative">
                <div className="flex justify-center gap-2 mb-4">
                  {(["after", "before"] as const).map((v) => (
                    <button
                      key={v}
                      onClick={() => setView(v)}
                      style={{
                        background: view === v ? (v === "after" ? "rgba(201,169,110,0.9)" : "rgba(13,11,9,0.9)") : "rgba(201,169,110,0.08)",
                        color: view === v ? (v === "after" ? "#0d0b09" : "#f0e8d8") : "#9a8a72",
                        border: "1px solid rgba(201,169,110,0.25)",
                        fontFamily: "var(--font-body)",
                        letterSpacing: "0.1em",
                      }}
                      className="px-5 py-2 rounded-full text-xs uppercase tracking-wider transition-all"
                    >
                      {v === "after" ? t("result.after") : t("result.before")}
                    </button>
                  ))}
                </div>
                <div className="relative rounded-2xl overflow-hidden mx-auto" style={{ maxWidth: 480, aspectRatio: "4/5", background: "#1a1610" }}>
                  {view === "after" && afterUrl ? (
                    <img src={afterUrl} alt="" className="w-full h-full object-cover" />
                  ) : beforeUrl ? (
                    <img src={beforeUrl} alt="" className="w-full h-full object-cover" style={{ filter: "sepia(50%) contrast(85%) brightness(75%)" }} />
                  ) : (
                    <Image src={view === "after" ? fallbackAfter : fallbackBefore} alt="" fill className="object-cover" style={view === "before" ? { filter: "sepia(50%) contrast(85%) brightness(75%)" } : undefined} />
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="lg:w-72 w-full">
            <div style={{ background: "#1a1610", border: "1px solid rgba(201,169,110,0.15)" }} className="rounded-2xl p-6 space-y-4">
              <div>
                <p style={{ color: "#9a8a72", fontFamily: "var(--font-body)", letterSpacing: "0.1em" }} className="text-xs uppercase mb-2">{t("result.output")}</p>
                <p style={{ color: "#c9a96e", fontFamily: "var(--font-display)", fontWeight: 500 }} className="text-lg">
                  {mode === "video" ? t("result.videoOutput") : t("result.photoOutput")}
                </p>
              </div>
              <div style={{ borderTop: "1px solid rgba(201,169,110,0.12)" }} className="pt-4 space-y-3">
                <button
                  onClick={handleDownload}
                  style={{ background: "linear-gradient(135deg, #c9a96e 0%, #a07850 100%)", color: "#0d0b09", fontFamily: "var(--font-body)", letterSpacing: "0.08em" }}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm uppercase tracking-wider font-medium hover:opacity-90 transition-opacity"
                >
                  <Download size={15} />
                  {t("result.download")}
                </button>
                <button
                  onClick={handleShare}
                  style={{ background: shared ? "rgba(107,93,138,0.3)" : "rgba(107,93,138,0.15)", border: "1px solid rgba(107,93,138,0.4)", color: "#8a7ab0", fontFamily: "var(--font-body)", letterSpacing: "0.08em" }}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm uppercase tracking-wider hover:opacity-80 transition-all"
                >
                  <Share2 size={15} />
                  {shared ? t("result.linkCopied") : t("result.share")}
                </button>
              </div>
              <div style={{ borderTop: "1px solid rgba(201,169,110,0.12)" }} className="pt-4">
                <Link href="/upload" style={{ color: "#9a8a72", fontFamily: "var(--font-body)" }} className="w-full flex items-center justify-center gap-2 py-2 text-sm hover:text-foreground transition-colors">
                  <RotateCcw size={13} />
                  {t("result.restoreAnother")}
                </Link>
              </div>
            </div>
            <div style={{ background: "rgba(201,169,110,0.04)", border: "1px solid rgba(201,169,110,0.1)" }} className="rounded-xl p-4 mt-4 space-y-2">
              {[
                [t("result.metadata.resolution"), t("result.metadata.resolutionValue")],
                [t("result.metadata.quality"), t("result.metadata.qualityValue")],
                [t("result.metadata.format"), mode === "video" ? t("result.metadata.formatVideo") : t("result.metadata.formatPhoto")],
                [t("result.metadata.processing"), t("result.metadata.processingValue")],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between items-center">
                  <span style={{ color: "#9a8a72", fontFamily: "var(--font-body)" }} className="text-xs">{k}</span>
                  <span style={{ color: "#c9a96e", fontFamily: "var(--font-mono)" }} className="text-xs">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
