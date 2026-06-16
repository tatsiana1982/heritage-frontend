import { useState } from "react";
import { motion } from "motion/react";
import { useLang } from "./LanguageContext";
import { Download, Share2, RotateCcw, Sparkles } from "lucide-react";

type Screen = "landing" | "upload" | "processing" | "result" | "payment" | "gallery";

interface ResultPageProps {
  onNavigate: (screen: Screen) => void;
  mode: "photo" | "video";
}

const RESTORED_PHOTO = "https://images.unsplash.com/photo-1778165489281-3ee7b0b148ec?w=800&h=1000&fit=crop&auto=format";
const ORIGINAL_PHOTO = "https://images.unsplash.com/photo-1629470937879-8fae506df8fb?w=800&h=1000&fit=crop&auto=format";
const LAVENDER_COUPLE = "https://images.unsplash.com/photo-1619732893397-999512a4727a?w=600&h=900&fit=crop&auto=format";

export function ResultPage({ onNavigate, mode }: ResultPageProps) {
  const { tr } = useLang();
  const [view, setView] = useState<"after" | "before">("after");
  const [shared, setShared] = useState(false);

  const handleShare = () => {
    setShared(true);
    setTimeout(() => setShared(false), 2500);
  };

  return (
    <div style={{ background: "#0d0b09", minHeight: "100vh" }} className="pt-24 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-6">
            <div
              style={{ background: "rgba(201,169,110,0.15)", border: "1px solid rgba(201,169,110,0.3)" }}
              className="flex items-center gap-2 px-4 py-2 rounded-full"
            >
              <Sparkles size={13} style={{ color: "#c9a96e" }} />
              <span style={{ color: "#c9a96e", fontFamily: "var(--font-body)", letterSpacing: "0.1em", fontSize: "0.75rem" }}>
                {tr("common_ai_note")}
              </span>
            </div>
          </div>
          <h1
            style={{ fontFamily: "var(--font-display)", color: "#f0e8d8", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 500 }}
            className="mb-3"
          >
            {tr("result_title")}
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15 }}
          className="flex flex-col lg:flex-row gap-8 items-start"
        >
          {/* Image/video area */}
          <div className="flex-1">
            {mode === "video" ? (
              <div
                className="relative rounded-2xl overflow-hidden mx-auto"
                style={{ maxWidth: 420, aspectRatio: "9/16", background: "#1a1610" }}
              >
                <img
                  src={LAVENDER_COUPLE}
                  alt="Cinematic couple memory video preview"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to bottom, transparent 50%, rgba(13,11,9,0.7) 100%)" }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      background: "rgba(201,169,110,0.9)",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <div style={{ width: 0, height: 0, borderTop: "10px solid transparent", borderBottom: "10px solid transparent", borderLeft: "18px solid #0d0b09", marginLeft: 4 }} />
                  </div>
                </div>
                <div className="absolute bottom-6 left-6">
                  <p style={{ color: "#f0e8d8", fontFamily: "var(--font-display)", fontStyle: "italic" }} className="text-sm">
                    Lavender Horizon — Cinematic Memory
                  </p>
                </div>
                {/* Gold border */}
                <div className="absolute inset-0 rounded-2xl" style={{ boxShadow: "inset 0 0 0 1px rgba(201,169,110,0.35)" }} />
              </div>
            ) : (
              <div className="relative">
                {/* Before/after toggle */}
                <div className="flex justify-center gap-2 mb-4">
                  {(["after", "before"] as const).map((v) => (
                    <button
                      key={v}
                      onClick={() => setView(v)}
                      style={{
                        background: view === v
                          ? (v === "after" ? "rgba(201,169,110,0.9)" : "rgba(13,11,9,0.9)")
                          : "rgba(201,169,110,0.08)",
                        color: view === v
                          ? (v === "after" ? "#0d0b09" : "#f0e8d8")
                          : "#9a8a72",
                        border: "1px solid rgba(201,169,110,0.25)",
                        fontFamily: "var(--font-body)",
                        letterSpacing: "0.1em",
                      }}
                      className="px-5 py-2 rounded-full text-xs uppercase tracking-wider transition-all"
                    >
                      {v === "after" ? tr("result_after") : tr("result_before")}
                    </button>
                  ))}
                </div>

                <motion.div
                  key={view}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="relative rounded-2xl overflow-hidden mx-auto"
                  style={{ maxWidth: 480, aspectRatio: "4/5", background: "#1a1610" }}
                >
                  <img
                    src={view === "after" ? RESTORED_PHOTO : ORIGINAL_PHOTO}
                    alt={view === "after" ? "Restored portrait" : "Original photo"}
                    className="w-full h-full object-cover"
                    style={view === "before" ? { filter: "sepia(50%) contrast(85%) brightness(75%)" } : {}}
                  />
                  {view === "after" && (
                    <div className="absolute inset-0 rounded-2xl" style={{ boxShadow: "inset 0 0 0 1px rgba(201,169,110,0.35)" }} />
                  )}
                </motion.div>
              </div>
            )}
          </div>

          {/* Actions panel */}
          <div className="lg:w-72 w-full">
            <div
              style={{ background: "#1a1610", border: "1px solid rgba(201,169,110,0.15)" }}
              className="rounded-2xl p-6 space-y-4"
            >
              <div>
                <p style={{ color: "#9a8a72", fontFamily: "var(--font-body)", letterSpacing: "0.1em" }} className="text-xs uppercase mb-2">
                  Output
                </p>
                <p style={{ color: "#c9a96e", fontFamily: "var(--font-display)", fontWeight: 500 }} className="text-lg">
                  {mode === "video" ? "8K Cinematic MP4" : "8K Restored JPG"}
                </p>
              </div>

              <div style={{ borderTop: "1px solid rgba(201,169,110,0.12)" }} className="pt-4 space-y-3">
                <button
                  style={{
                    background: "linear-gradient(135deg, #c9a96e 0%, #a07850 100%)",
                    color: "#0d0b09",
                    fontFamily: "var(--font-body)",
                    letterSpacing: "0.08em",
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm uppercase tracking-wider font-medium hover:opacity-90 transition-opacity"
                >
                  <Download size={15} />
                  {tr("result_download")}
                </button>

                <button
                  onClick={handleShare}
                  style={{
                    background: shared ? "rgba(107,93,138,0.3)" : "rgba(107,93,138,0.15)",
                    border: "1px solid rgba(107,93,138,0.4)",
                    color: "#8a7ab0",
                    fontFamily: "var(--font-body)",
                    letterSpacing: "0.08em",
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm uppercase tracking-wider hover:opacity-80 transition-all"
                >
                  <Share2 size={15} />
                  {shared ? "Link Copied!" : tr("result_share")}
                </button>
              </div>

              <div style={{ borderTop: "1px solid rgba(201,169,110,0.12)" }} className="pt-4">
                <button
                  onClick={() => onNavigate("upload")}
                  style={{ color: "#9a8a72", fontFamily: "var(--font-body)" }}
                  className="w-full flex items-center justify-center gap-2 py-2 text-sm hover:text-foreground transition-colors"
                >
                  <RotateCcw size={13} />
                  {tr("result_restore_another")}
                </button>
              </div>
            </div>

            {/* Metadata */}
            <div
              style={{ background: "rgba(201,169,110,0.04)", border: "1px solid rgba(201,169,110,0.1)" }}
              className="rounded-xl p-4 mt-4 space-y-2"
            >
              {[
                ["Resolution", "8K Ultra HD"],
                ["Quality", "Studio / ProRes"],
                ["Format", mode === "video" ? "MP4 H.265" : "JPG 100%"],
                ["Processing", "Premium AI"],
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
