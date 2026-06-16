import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useLang } from "./LanguageContext";

type Screen = "landing" | "upload" | "processing" | "result" | "payment" | "gallery";

interface ProcessingPageProps {
  onNavigate: (screen: Screen) => void;
  mode: "photo" | "video";
}

export function ProcessingPage({ onNavigate, mode }: ProcessingPageProps) {
  const { tr } = useLang();
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const steps = [
    tr("processing_step1"),
    tr("processing_step2"),
    tr("processing_step3"),
    tr("processing_step4"),
  ];

  useEffect(() => {
    const duration = mode === "video" ? 6000 : 4000;
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(p + 1.2, 100);
        const stepIndex = Math.floor((next / 100) * steps.length);
        setStep(Math.min(stepIndex, steps.length - 1));
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => onNavigate("result"), 600);
        }
        return next;
      });
    }, duration / 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{ background: "#0d0b09", minHeight: "100vh" }}
      className="flex flex-col items-center justify-center px-6 text-center"
    >
      {/* Animated orb */}
      <div className="relative mb-16">
        <div
          style={{
            width: 180,
            height: 180,
            background: "radial-gradient(circle at 40% 40%, rgba(201,169,110,0.25) 0%, rgba(107,93,138,0.15) 50%, transparent 100%)",
            borderRadius: "50%",
            position: "relative",
          }}
        >
          {/* Rotating ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              border: "1.5px solid transparent",
              borderTopColor: "#c9a96e",
              borderRightColor: "rgba(201,169,110,0.3)",
            }}
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
            style={{
              position: "absolute",
              inset: 12,
              borderRadius: "50%",
              border: "1px solid transparent",
              borderTopColor: "#8a7ab0",
              borderLeftColor: "rgba(107,93,138,0.3)",
            }}
          />
          {/* Center glow */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              style={{
                width: 60,
                height: 60,
                background: "radial-gradient(circle, rgba(201,169,110,0.5) 0%, transparent 70%)",
                borderRadius: "50%",
              }}
            />
          </div>
        </div>
      </div>

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ fontFamily: "var(--font-display)", color: "#f0e8d8", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 500 }}
        className="mb-4"
      >
        {tr("processing_title")}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        style={{ color: "#9a8a72", fontFamily: "var(--font-body)", fontStyle: "italic" }}
        className="text-base mb-12"
      >
        {tr("processing_sub")}
      </motion.p>

      {/* Progress bar */}
      <div className="w-full max-w-sm mb-8">
        <div
          style={{ background: "rgba(201,169,110,0.1)", borderRadius: 99, height: 3, overflow: "hidden" }}
        >
          <motion.div
            style={{
              height: "100%",
              background: "linear-gradient(90deg, #c9a96e, #8a7ab0)",
              borderRadius: 99,
              width: `${progress}%`,
            }}
            transition={{ duration: 0.05 }}
          />
        </div>
        <div className="flex justify-between mt-2">
          <span style={{ color: "#9a8a72", fontFamily: "var(--font-body)" }} className="text-xs">
            {Math.floor(progress)}%
          </span>
          <span style={{ color: "#c9a96e", fontFamily: "var(--font-body)" }} className="text-xs">
            {mode === "video" ? "8K Video" : "8K Photo"}
          </span>
        </div>
      </div>

      {/* Steps */}
      <div className="space-y-3 w-full max-w-xs">
        {steps.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: i <= step ? 1 : 0.25, x: 0 }}
            transition={{ delay: i * 0.15 }}
            className="flex items-center gap-3"
          >
            <div
              style={{
                width: 20,
                height: 20,
                borderRadius: "50%",
                background: i < step
                  ? "rgba(201,169,110,0.9)"
                  : i === step
                  ? "rgba(201,169,110,0.2)"
                  : "rgba(201,169,110,0.05)",
                border: i === step ? "1px solid #c9a96e" : "1px solid rgba(201,169,110,0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {i < step && (
                <span style={{ color: "#0d0b09", fontSize: 10 }}>✓</span>
              )}
              {i === step && (
                <motion.div
                  animate={{ scale: [0.6, 1, 0.6] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  style={{ width: 6, height: 6, background: "#c9a96e", borderRadius: "50%" }}
                />
              )}
            </div>
            <span
              style={{
                color: i <= step ? "#f0e8d8" : "#9a8a72",
                fontFamily: "var(--font-body)",
              }}
              className="text-sm"
            >
              {s}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
