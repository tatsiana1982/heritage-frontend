"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, Sparkles, Film, CheckCircle2 } from "lucide-react";
import { useLanguageStore } from "@/store/language";
import { EXAMPLE_ASSETS } from "@/lib/examples";

export function LandingPage() {
  const { t } = useLanguageStore();

  return (
    <div style={{ background: "#0d0b09", minHeight: "100vh" }}>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-24 pb-20">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(107,93,138,0.15) 0%, rgba(201,169,110,0.06) 50%, transparent 100%)",
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 mb-8">
              <div style={{ background: "rgba(107,93,138,0.2)", border: "1px solid rgba(107,93,138,0.4)" }} className="px-4 py-1.5 rounded-full">
                <span style={{ color: "#8a7ab0", fontFamily: "var(--font-body)", letterSpacing: "0.12em" }} className="text-xs uppercase">
                  {t("landing.badge")}
                </span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              style={{ fontFamily: "var(--font-display)", color: "#f0e8d8", fontSize: "clamp(2.8rem, 6vw, 5rem)", lineHeight: 1.1, fontWeight: 600 }}
              className="mb-6"
            >
              {t("landing.hero.tagline")}
            </motion.h1>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="mb-10 space-y-2">
              {[t("landing.hero.sub1"), t("landing.hero.sub2"), t("landing.hero.sub3")].map((line, i) => (
                <p key={i} style={{ color: "#9a8a72", fontFamily: "var(--font-body)", lineHeight: 1.7 }} className="text-base">
                  {line}
                </p>
              ))}
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link
                href="/upload"
                style={{ background: "linear-gradient(135deg, #c9a96e 0%, #a07850 100%)", color: "#0d0b09", fontFamily: "var(--font-body)", letterSpacing: "0.06em" }}
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm uppercase tracking-widest font-medium hover:opacity-90 transition-opacity"
              >
                <Sparkles size={15} />
                {t("landing.hero.ctaPhoto")}
              </Link>
              <Link
                href="/upload"
                style={{ background: "rgba(107,93,138,0.15)", border: "1px solid rgba(107,93,138,0.4)", color: "#8a7ab0", fontFamily: "var(--font-body)", letterSpacing: "0.06em" }}
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm uppercase tracking-widest font-medium hover:bg-[rgba(107,93,138,0.25)] transition-colors"
              >
                <Film size={15} />
                {t("landing.hero.ctaVideo")}
              </Link>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="flex gap-4 flex-wrap">
              {[
                { label: t("landing.hero.badgePhoto"), price: t("landing.hero.badgePhotoPrice") },
                { label: t("landing.hero.badgeVideo"), price: t("landing.hero.badgeVideoPrice") },
              ].map((b, i) => (
                <div key={i} style={{ background: "rgba(201,169,110,0.08)", border: "1px solid rgba(201,169,110,0.25)" }} className="flex items-center gap-3 px-4 py-2.5 rounded-xl">
                  <span style={{ color: "#c9a96e", fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 600 }}>{b.price}</span>
                  <span style={{ color: "#9a8a72", fontFamily: "var(--font-body)" }} className="text-sm">{b.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="relative">
            <div className="relative grid grid-cols-2 gap-4">
              <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: "3/4" }}>
                <Image src={EXAMPLE_ASSETS.cracked.before} alt="" fill className="object-cover" style={{ filter: "sepia(60%) contrast(90%) brightness(80%) grayscale(30%)" }} />
                <div className="absolute bottom-3 left-3">
                  <span style={{ background: "rgba(13,11,9,0.7)", color: "#9a8a72", fontFamily: "var(--font-body)", letterSpacing: "0.1em", fontSize: "0.65rem" }} className="px-2.5 py-1 rounded-full uppercase">
                    {t("landing.before")}
                  </span>
                </div>
              </div>
              <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: "3/4" }}>
                <Image src={EXAMPLE_ASSETS.cracked.after} alt="" fill className="object-cover" />
                <div className="absolute bottom-3 left-3">
                  <span style={{ background: "rgba(201,169,110,0.9)", color: "#0d0b09", fontFamily: "var(--font-body)", letterSpacing: "0.1em", fontSize: "0.65rem" }} className="px-2.5 py-1 rounded-full uppercase font-medium">
                    {t("landing.after")}
                  </span>
                </div>
              </div>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-5 py-2.5 rounded-full whitespace-nowrap" style={{ background: "#1a1610", border: "1px solid rgba(201,169,110,0.3)", boxShadow: "0 8px 32px rgba(0,0,0,0.5)" }}>
                <Sparkles size={13} style={{ color: "#c9a96e" }} />
                <span style={{ color: "#c9a96e", fontFamily: "var(--font-body)", fontSize: "0.75rem", letterSpacing: "0.08em" }}>{t("landing.aiBadge")}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section style={{ borderTop: "1px solid rgba(201,169,110,0.1)" }} className="py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-20">
            <p style={{ color: "#6b5d8a", fontFamily: "var(--font-body)", letterSpacing: "0.15em" }} className="text-xs uppercase mb-4">{t("landing.process")}</p>
            <h2 style={{ fontFamily: "var(--font-display)", color: "#f0e8d8", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 500 }}>{t("landing.how.title")}</h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: t("landing.how.step1Title"), desc: t("landing.how.step1Desc") },
              { step: "02", title: t("landing.how.step2Title"), desc: t("landing.how.step2Desc") },
              { step: "03", title: t("landing.how.step3Title"), desc: t("landing.how.step3Desc") },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} style={{ background: "#1a1610", border: "1px solid rgba(201,169,110,0.15)" }} className="p-8 rounded-2xl relative">
                <div style={{ fontFamily: "var(--font-display)", color: "rgba(201,169,110,0.15)", fontSize: "4rem", fontWeight: 700, lineHeight: 1 }} className="mb-6">{item.step}</div>
                <h3 style={{ fontFamily: "var(--font-display)", color: "#f0e8d8", fontWeight: 500 }} className="mb-3 text-lg">{item.title}</h3>
                <p style={{ color: "#9a8a72", fontFamily: "var(--font-body)", lineHeight: 1.7 }} className="text-sm">{item.desc}</p>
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

      <section style={{ borderTop: "1px solid rgba(201,169,110,0.1)" }} className="py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <p style={{ color: "#6b5d8a", fontFamily: "var(--font-body)", letterSpacing: "0.15em" }} className="text-xs uppercase mb-4">{t("landing.results")}</p>
            <h2 style={{ fontFamily: "var(--font-display)", color: "#f0e8d8", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 500 }}>{t("gallery.title")}</h2>
            <p style={{ color: "#9a8a72", fontFamily: "var(--font-body)" }} className="mt-4 text-sm">{t("gallery.sub")}</p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: "4/3", background: "#1a1610" }}>
              <Image src={EXAMPLE_ASSETS.vintage} alt="" fill className="object-cover opacity-90" />
              <div className="absolute bottom-6 left-6">
                <span style={{ color: "#c9a96e", fontFamily: "var(--font-display)", fontStyle: "italic" }} className="text-sm">{t("gallery.caption3")}</span>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.15 }} className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: "4/3", background: "#1a1610" }}>
              <Image src={EXAMPLE_ASSETS.couple.preview} alt="" fill className="object-contain opacity-90" />
              <div className="absolute bottom-6 left-6">
                <span style={{ color: "#8a7ab0", fontFamily: "var(--font-display)", fontStyle: "italic" }} className="text-sm">{t("gallery.coupleCaption")}</span>
              </div>
              <div className="absolute top-4 left-4">
                <span style={{ background: "rgba(107,93,138,0.85)", color: "#f0e8d8", fontFamily: "var(--font-body)", fontSize: "0.65rem" }} className="flex items-center gap-1.5 px-3 py-1 rounded-full uppercase tracking-wider">
                  <Film size={10} /> {t("landing.cinematicVideo")}
                </span>
              </div>
            </motion.div>
          </div>
          <div className="text-center mt-12">
            <Link href="/gallery" style={{ color: "#c9a96e", fontFamily: "var(--font-body)", letterSpacing: "0.1em", border: "1px solid rgba(201,169,110,0.3)" }} className="inline-block px-8 py-3 rounded-full text-sm uppercase tracking-widest hover:bg-[rgba(201,169,110,0.08)] transition-colors">
              {t("nav.gallery")} →
            </Link>
          </div>
        </div>
      </section>

      <section style={{ borderTop: "1px solid rgba(201,169,110,0.1)" }} className="py-28 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <p style={{ color: "#6b5d8a", fontFamily: "var(--font-body)", letterSpacing: "0.15em" }} className="text-xs uppercase mb-4">{t("landing.pricing.label")}</p>
            <h2 style={{ fontFamily: "var(--font-display)", color: "#f0e8d8", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 500 }}>{t("landing.pricing.title")}</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              {
                title: t("landing.hero.badgePhoto"),
                price: "$2",
                features: [t("payment.photoF1"), t("payment.photoF2"), t("payment.photoF3"), t("payment.photoF4")],
                accent: "#c9a96e",
                accentBg: "rgba(201,169,110,0.1)",
              },
              {
                title: t("landing.hero.badgeVideo"),
                price: "$5",
                features: [t("payment.videoF1"), t("payment.videoF2"), t("payment.videoF3"), t("payment.videoF4")],
                accent: "#8a7ab0",
                accentBg: "rgba(107,93,138,0.1)",
              },
            ].map((plan, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ background: "#1a1610", border: `1px solid ${plan.accent}40` }} className="p-8 rounded-2xl">
                <p style={{ color: plan.accent, fontFamily: "var(--font-body)", letterSpacing: "0.1em" }} className="text-xs uppercase mb-3">{plan.title}</p>
                <div style={{ fontFamily: "var(--font-display)", color: "#f0e8d8", fontSize: "3rem", fontWeight: 600, lineHeight: 1 }} className="mb-6">{plan.price}</div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3">
                      <CheckCircle2 size={14} style={{ color: plan.accent, flexShrink: 0 }} />
                      <span style={{ color: "#9a8a72", fontFamily: "var(--font-body)" }} className="text-sm">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/upload" style={{ background: plan.accentBg, border: `1px solid ${plan.accent}50`, color: plan.accent, fontFamily: "var(--font-body)", letterSpacing: "0.08em" }} className="block w-full py-3 rounded-xl text-sm uppercase tracking-wider text-center hover:opacity-80 transition-opacity">
                  {t("landing.pricing.getStarted")}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <footer style={{ borderTop: "1px solid rgba(201,169,110,0.1)" }} className="py-12 px-6 text-center">
        <p style={{ fontFamily: "var(--font-display)", color: "#c9a96e", fontSize: "1.5rem", fontWeight: 500, fontStyle: "italic" }}>{t("landing.footer.brand")}</p>
        <p style={{ color: "#9a8a72", fontFamily: "var(--font-body)" }} className="mt-3 text-xs">{t("landing.footer.tagline")}</p>
      </footer>
    </div>
  );
}
