import { motion } from "motion/react";
import { useLang } from "./LanguageContext";
import { ArrowRight, Sparkles, Film, CheckCircle2 } from "lucide-react";

type Screen = "landing" | "upload" | "processing" | "result" | "payment" | "gallery";

interface LandingPageProps {
  onNavigate: (screen: Screen) => void;
}

const BEFORE_IMG = "https://images.unsplash.com/photo-1629470937879-8fae506df8fb?w=600&h=800&fit=crop&auto=format";
const AFTER_IMG = "https://images.unsplash.com/photo-1778165489281-3ee7b0b148ec?w=600&h=800&fit=crop&auto=format";
const LAVENDER_IMG = "https://images.unsplash.com/photo-1619732893397-999512a4727a?w=800&h=600&fit=crop&auto=format";
const VINTAGE_IMG = "https://images.unsplash.com/photo-1707772558466-ff2df3e263f8?w=800&h=600&fit=crop&auto=format";

export function LandingPage({ onNavigate }: LandingPageProps) {
  const { tr } = useLang();

  return (
    <div style={{ background: "#0d0b09", minHeight: "100vh" }}>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-24 pb-20">
        {/* Background grain texture overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
            opacity: 0.4,
          }}
        />
        {/* Radial glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(107,93,138,0.15) 0%, rgba(201,169,110,0.06) 50%, transparent 100%)",
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 mb-8"
            >
              <div
                style={{
                  background: "rgba(107,93,138,0.2)",
                  border: "1px solid rgba(107,93,138,0.4)",
                }}
                className="px-4 py-1.5 rounded-full"
              >
                <span
                  style={{ color: "#8a7ab0", fontFamily: "var(--font-body)", letterSpacing: "0.12em" }}
                  className="text-xs uppercase"
                >
                  Premium AI Heritage Restoration
                </span>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              style={{
                fontFamily: "var(--font-display)",
                color: "#f0e8d8",
                fontSize: "clamp(2.8rem, 6vw, 5rem)",
                lineHeight: 1.1,
                fontWeight: 600,
              }}
              className="mb-6"
            >
              {tr("hero_tagline")}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mb-10 space-y-2"
            >
              {[tr("hero_sub1"), tr("hero_sub2"), tr("hero_sub3")].map((line, i) => (
                <p key={i} style={{ color: "#9a8a72", fontFamily: "var(--font-body)", lineHeight: 1.7 }} className="text-base">
                  {line}
                </p>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <button
                onClick={() => onNavigate("upload")}
                style={{
                  background: "linear-gradient(135deg, #c9a96e 0%, #a07850 100%)",
                  color: "#0d0b09",
                  fontFamily: "var(--font-body)",
                  letterSpacing: "0.06em",
                }}
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm uppercase tracking-widest font-medium hover:opacity-90 transition-opacity"
              >
                <Sparkles size={15} />
                {tr("hero_cta_photo")}
              </button>
              <button
                onClick={() => onNavigate("upload")}
                style={{
                  background: "rgba(107,93,138,0.15)",
                  border: "1px solid rgba(107,93,138,0.4)",
                  color: "#8a7ab0",
                  fontFamily: "var(--font-body)",
                  letterSpacing: "0.06em",
                }}
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm uppercase tracking-widest font-medium hover:bg-[rgba(107,93,138,0.25)] transition-colors"
              >
                <Film size={15} />
                {tr("hero_cta_video")}
              </button>
            </motion.div>

            {/* Price badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex gap-4 flex-wrap"
            >
              {[
                { label: tr("hero_badge_photo"), price: tr("hero_badge_photo_price") },
                { label: tr("hero_badge_video"), price: tr("hero_badge_video_price") },
              ].map((b, i) => (
                <div
                  key={i}
                  style={{
                    background: "rgba(201,169,110,0.08)",
                    border: "1px solid rgba(201,169,110,0.25)",
                  }}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-xl"
                >
                  <span style={{ color: "#c9a96e", fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 600 }}>
                    {b.price}
                  </span>
                  <span style={{ color: "#9a8a72", fontFamily: "var(--font-body)" }} className="text-sm">
                    {b.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Before/After visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative"
          >
            <div className="relative grid grid-cols-2 gap-4">
              {/* Before */}
              <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: "3/4" }}>
                <img
                  src={BEFORE_IMG}
                  alt="Old cracked portrait before restoration"
                  className="w-full h-full object-cover"
                  style={{ filter: "sepia(60%) contrast(90%) brightness(80%) grayscale(30%)" }}
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to bottom, transparent 60%, rgba(13,11,9,0.7) 100%)" }}
                />
                <div className="absolute bottom-3 left-3">
                  <span
                    style={{
                      background: "rgba(13,11,9,0.7)",
                      color: "#9a8a72",
                      fontFamily: "var(--font-body)",
                      letterSpacing: "0.1em",
                      fontSize: "0.65rem",
                    }}
                    className="px-2.5 py-1 rounded-full uppercase"
                  >
                    Before
                  </span>
                </div>
              </div>

              {/* After */}
              <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: "3/4" }}>
                <img
                  src={AFTER_IMG}
                  alt="Beautifully restored portrait"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to bottom, transparent 60%, rgba(13,11,9,0.5) 100%)" }}
                />
                {/* Gold glow border */}
                <div
                  className="absolute inset-0 rounded-2xl"
                  style={{ boxShadow: "inset 0 0 0 1px rgba(201,169,110,0.4), 0 0 40px rgba(201,169,110,0.12)" }}
                />
                <div className="absolute bottom-3 left-3">
                  <span
                    style={{
                      background: "rgba(201,169,110,0.9)",
                      color: "#0d0b09",
                      fontFamily: "var(--font-body)",
                      letterSpacing: "0.1em",
                      fontSize: "0.65rem",
                    }}
                    className="px-2.5 py-1 rounded-full uppercase font-medium"
                  >
                    After
                  </span>
                </div>
              </div>

              {/* AI badge overlay */}
              <div
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-5 py-2.5 rounded-full whitespace-nowrap"
                style={{
                  background: "#1a1610",
                  border: "1px solid rgba(201,169,110,0.3)",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
                }}
              >
                <Sparkles size={13} style={{ color: "#c9a96e" }} />
                <span style={{ color: "#c9a96e", fontFamily: "var(--font-body)", fontSize: "0.75rem", letterSpacing: "0.08em" }}>
                  Premium AI Restoration
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section style={{ borderTop: "1px solid rgba(201,169,110,0.1)" }} className="py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <p style={{ color: "#6b5d8a", fontFamily: "var(--font-body)", letterSpacing: "0.15em" }} className="text-xs uppercase mb-4">
              Process
            </p>
            <h2
              style={{ fontFamily: "var(--font-display)", color: "#f0e8d8", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 500 }}
            >
              {tr("how_title")}
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: tr("how_step1_title"), desc: tr("how_step1_desc") },
              { step: "02", title: tr("how_step2_title"), desc: tr("how_step2_desc") },
              { step: "03", title: tr("how_step3_title"), desc: tr("how_step3_desc") },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                style={{
                  background: "#1a1610",
                  border: "1px solid rgba(201,169,110,0.15)",
                }}
                className="p-8 rounded-2xl relative group hover:border-[rgba(201,169,110,0.35)] transition-colors"
              >
                <div
                  style={{ fontFamily: "var(--font-display)", color: "rgba(201,169,110,0.15)", fontSize: "4rem", fontWeight: 700, lineHeight: 1 }}
                  className="mb-6"
                >
                  {item.step}
                </div>
                <h3 style={{ fontFamily: "var(--font-display)", color: "#f0e8d8", fontWeight: 500 }} className="mb-3 text-lg">
                  {item.title}
                </h3>
                <p style={{ color: "#9a8a72", fontFamily: "var(--font-body)", lineHeight: 1.7 }} className="text-sm">
                  {item.desc}
                </p>
                {i < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 -translate-y-1/2 z-10">
                    <ArrowRight size={16} style={{ color: "rgba(201,169,110,0.3)" }} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery preview */}
      <section style={{ borderTop: "1px solid rgba(201,169,110,0.1)" }} className="py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p style={{ color: "#6b5d8a", fontFamily: "var(--font-body)", letterSpacing: "0.15em" }} className="text-xs uppercase mb-4">
              Results
            </p>
            <h2
              style={{ fontFamily: "var(--font-display)", color: "#f0e8d8", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 500 }}
            >
              {tr("gallery_title")}
            </h2>
            <p style={{ color: "#9a8a72", fontFamily: "var(--font-body)" }} className="mt-4 text-sm">
              {tr("gallery_sub")}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-2xl overflow-hidden group"
              style={{ aspectRatio: "4/3", background: "#1a1610" }}
            >
              <img src={VINTAGE_IMG} alt="Antique portrait restoration" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" />
              <div style={{ background: "linear-gradient(to bottom, transparent 40%, rgba(13,11,9,0.85) 100%)" }} className="absolute inset-0" />
              <div className="absolute bottom-6 left-6">
                <span style={{ color: "#c9a96e", fontFamily: "var(--font-display)", fontStyle: "italic" }} className="text-sm">
                  {tr("gallery_caption3")}
                </span>
              </div>
              <div className="absolute top-4 right-4 flex gap-2">
                <span style={{ background: "rgba(13,11,9,0.7)", color: "#9a8a72", fontFamily: "var(--font-body)", fontSize: "0.65rem" }} className="px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Before
                </span>
                <span style={{ background: "rgba(201,169,110,0.9)", color: "#0d0b09", fontFamily: "var(--font-body)", fontSize: "0.65rem" }} className="px-2.5 py-1 rounded-full uppercase tracking-wider font-medium">
                  After
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="relative rounded-2xl overflow-hidden group"
              style={{ aspectRatio: "4/3", background: "#1a1610" }}
            >
              <img src={LAVENDER_IMG} alt="Couple in lavender field cinematic video" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" />
              <div style={{ background: "linear-gradient(to bottom, transparent 40%, rgba(13,11,9,0.85) 100%)" }} className="absolute inset-0" />
              <div className="absolute bottom-6 left-6">
                <span style={{ color: "#8a7ab0", fontFamily: "var(--font-display)", fontStyle: "italic" }} className="text-sm">
                  {tr("gallery_couple_caption")}
                </span>
              </div>
              <div className="absolute top-4 left-4">
                <span
                  style={{
                    background: "rgba(107,93,138,0.85)",
                    color: "#f0e8d8",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.65rem",
                  }}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-full uppercase tracking-wider"
                >
                  <Film size={10} /> Cinematic Video
                </span>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <button
              onClick={() => onNavigate("gallery")}
              style={{
                color: "#c9a96e",
                fontFamily: "var(--font-body)",
                letterSpacing: "0.1em",
                border: "1px solid rgba(201,169,110,0.3)",
              }}
              className="px-8 py-3 rounded-full text-sm uppercase tracking-widest hover:bg-[rgba(201,169,110,0.08)] transition-colors"
            >
              {tr("nav_gallery")} →
            </button>
          </motion.div>
        </div>
      </section>

      {/* Pricing */}
      <section style={{ borderTop: "1px solid rgba(201,169,110,0.1)" }} className="py-28 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p style={{ color: "#6b5d8a", fontFamily: "var(--font-body)", letterSpacing: "0.15em" }} className="text-xs uppercase mb-4">
              Pricing
            </p>
            <h2 style={{ fontFamily: "var(--font-display)", color: "#f0e8d8", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 500 }}>
              Simple, honest pricing.
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-6">
            {[
              {
                title: tr("hero_badge_photo"),
                price: "$2",
                features: ["8K resolution output", "Full color restoration", "Identity preserved", "JPG download"],
                accent: "#c9a96e",
                accentBg: "rgba(201,169,110,0.1)",
              },
              {
                title: tr("hero_badge_video"),
                price: "$5",
                features: ["8K cinematic vertical video", "Lavender Horizon scene", "Couple identity preserved", "MP4 download"],
                accent: "#8a7ab0",
                accentBg: "rgba(107,93,138,0.1)",
              },
            ].map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{
                  background: "#1a1610",
                  border: `1px solid ${plan.accent}40`,
                }}
                className="p-8 rounded-2xl"
              >
                <div className="mb-6">
                  <p style={{ color: plan.accent, fontFamily: "var(--font-body)", letterSpacing: "0.1em" }} className="text-xs uppercase mb-3">
                    {plan.title}
                  </p>
                  <div style={{ fontFamily: "var(--font-display)", color: "#f0e8d8", fontSize: "3rem", fontWeight: 600, lineHeight: 1 }}>
                    {plan.price}
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3">
                      <CheckCircle2 size={14} style={{ color: plan.accent, flexShrink: 0 }} />
                      <span style={{ color: "#9a8a72", fontFamily: "var(--font-body)" }} className="text-sm">
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => onNavigate("upload")}
                  style={{
                    background: plan.accentBg,
                    border: `1px solid ${plan.accent}50`,
                    color: plan.accent,
                    fontFamily: "var(--font-body)",
                    letterSpacing: "0.08em",
                  }}
                  className="w-full py-3 rounded-xl text-sm uppercase tracking-wider hover:opacity-80 transition-opacity"
                >
                  Get Started
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid rgba(201,169,110,0.1)" }} className="py-12 px-6 text-center">
        <p style={{ fontFamily: "var(--font-display)", color: "#c9a96e", fontSize: "1.5rem", fontWeight: 500, fontStyle: "italic" }}>
          Heritage
        </p>
        <p style={{ color: "#9a8a72", fontFamily: "var(--font-body)" }} className="mt-3 text-xs">
          Your family history deserves to shine.
        </p>
      </footer>
    </div>
  );
}
