import { useState } from "react";
import { motion } from "motion/react";
import { useLang } from "./LanguageContext";
import { ShieldCheck, CheckCircle2, Lock, ArrowLeft } from "lucide-react";

type Screen = "landing" | "upload" | "processing" | "result" | "payment" | "gallery";

interface PaymentPageProps {
  onNavigate: (screen: Screen) => void;
  mode: "photo" | "video";
}

export function PaymentPage({ onNavigate, mode }: PaymentPageProps) {
  const { tr } = useLang();
  const [loading, setLoading] = useState(false);

  const isVideo = mode === "video";
  const price = isVideo ? "$5" : "$2";
  const title = isVideo ? tr("payment_video_title") : tr("payment_photo_title");
  const accent = isVideo ? "#8a7ab0" : "#c9a96e";
  const accentBg = isVideo ? "rgba(107,93,138,0.12)" : "rgba(201,169,110,0.12)";
  const accentBorder = isVideo ? "rgba(107,93,138,0.35)" : "rgba(201,169,110,0.35)";

  const features = isVideo
    ? [tr("payment_video_f1"), tr("payment_video_f2"), tr("payment_video_f3"), tr("payment_video_f4")]
    : [tr("payment_photo_f1"), tr("payment_photo_f2"), tr("payment_photo_f3"), tr("payment_photo_f4")];

  const handlePay = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onNavigate("processing");
    }, 1800);
  };

  return (
    <div style={{ background: "#0d0b09", minHeight: "100vh" }} className="pt-24 pb-20 px-6 flex items-start justify-center">
      <div className="w-full max-w-lg">
        {/* Back */}
        <button
          onClick={() => onNavigate("upload")}
          style={{ color: "#9a8a72", fontFamily: "var(--font-body)" }}
          className="flex items-center gap-2 text-sm mb-10 hover:text-foreground transition-colors"
        >
          <ArrowLeft size={14} /> {tr("common_back")}
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <p style={{ color: "#6b5d8a", fontFamily: "var(--font-body)", letterSpacing: "0.15em" }} className="text-xs uppercase mb-4">
            Checkout
          </p>
          <h1
            style={{ fontFamily: "var(--font-display)", color: "#f0e8d8", fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 500 }}
            className="mb-2"
          >
            {tr("payment_title")}
          </h1>
          <p style={{ color: "#9a8a72", fontFamily: "var(--font-body)" }} className="text-sm">
            {tr("payment_sub")}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{ background: "#1a1610", border: `1px solid ${accentBorder}` }}
          className="rounded-2xl overflow-hidden mb-6"
        >
          {/* Order summary */}
          <div style={{ background: accentBg, borderBottom: `1px solid ${accentBorder}` }} className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p style={{ color: "#9a8a72", fontFamily: "var(--font-body)" }} className="text-xs uppercase tracking-wider mb-1">
                  {title}
                </p>
                <p style={{ fontFamily: "var(--font-display)", color: "#f0e8d8", fontSize: "2.2rem", fontWeight: 600, lineHeight: 1 }}>
                  {price}
                </p>
              </div>
              <div
                style={{ background: accentBg, border: `1px solid ${accentBorder}` }}
                className="w-14 h-14 rounded-full flex items-center justify-center"
              >
                <span style={{ fontSize: "1.6rem" }}>{isVideo ? "🎬" : "🖼️"}</span>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="p-6">
            <p style={{ color: "#9a8a72", fontFamily: "var(--font-body)", letterSpacing: "0.1em" }} className="text-xs uppercase mb-4">
              {tr("payment_includes")}
            </p>
            <ul className="space-y-3 mb-8">
              {features.map((f, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle2 size={15} style={{ color: accent, flexShrink: 0 }} />
                  <span style={{ color: "#f0e8d8", fontFamily: "var(--font-body)" }} className="text-sm">
                    {f}
                  </span>
                </li>
              ))}
            </ul>

            {/* PayPal button */}
            <button
              onClick={handlePay}
              disabled={loading}
              style={{
                background: loading ? "rgba(0,112,186,0.5)" : "#0070ba",
                color: "#fff",
                fontFamily: "var(--font-body)",
                letterSpacing: "0.04em",
                cursor: loading ? "not-allowed" : "pointer",
              }}
              className="w-full py-4 rounded-xl font-medium flex items-center justify-center gap-3 hover:opacity-90 transition-all text-base"
            >
              {loading ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                    style={{ width: 18, height: 18, border: "2px solid rgba(255,255,255,0.4)", borderTopColor: "#fff", borderRadius: "50%" }}
                  />
                  Processing…
                </>
              ) : (
                <>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                    <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106zm14.146-14.42a3.35 3.35 0 0 0-.607-.541c-.013.076-.026.175-.041.254-.93 4.778-4.005 7.201-9.138 7.201h-2.19a.563.563 0 0 0-.556.479l-1.187 7.527h-.506l-.24 1.516a.56.56 0 0 0 .554.647h3.882c.46 0 .85-.334.922-.788.06-.26.76-4.852.816-5.09a.932.932 0 0 1 .923-.788h.58c3.76 0 6.705-1.528 7.565-5.946.36-1.847.174-3.388-.777-4.471z"/>
                  </svg>
                  {tr("payment_btn")}
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="flex items-center gap-2">
            <Lock size={13} style={{ color: "#9a8a72" }} />
            <span style={{ color: "#9a8a72", fontFamily: "var(--font-body)" }} className="text-xs">
              {tr("payment_secure")}
            </span>
          </div>
          <div className="flex items-center gap-6">
            {["256-bit SSL", "PayPal Protected", "Instant delivery"].map((t) => (
              <div key={t} className="flex items-center gap-1.5">
                <ShieldCheck size={11} style={{ color: "rgba(201,169,110,0.5)" }} />
                <span style={{ color: "rgba(201,169,110,0.5)", fontFamily: "var(--font-body)" }} className="text-xs">
                  {t}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
