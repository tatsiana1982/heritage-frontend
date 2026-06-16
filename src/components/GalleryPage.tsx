"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { Film, ImageIcon } from "lucide-react";
import { useLanguageStore } from "@/store/language";
import { EXAMPLE_ASSETS } from "@/lib/examples";

const PHOTO_GALLERY = [
  { before: EXAMPLE_ASSETS.cracked.before, after: EXAMPLE_ASSETS.cracked.after, captionKey: "gallery.caption1" as const, date: "1924" },
  { before: EXAMPLE_ASSETS.childhood.before, after: EXAMPLE_ASSETS.childhood.after, captionKey: "gallery.caption2" as const, date: "1952" },
  { before: EXAMPLE_ASSETS.painting.before, after: EXAMPLE_ASSETS.painting.after, captionKey: "gallery.caption3" as const, date: "c. 1890" },
];

const VIDEO_GALLERY = [
  { img: EXAMPLE_ASSETS.couple.preview, video: EXAMPLE_ASSETS.couple.video },
];

export function GalleryPage() {
  const { t } = useLanguageStore();
  const [tab, setTab] = useState<"photos" | "videos">("photos");
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div style={{ background: "#0d0b09", minHeight: "100vh" }} className="pt-24 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-14">
          <p style={{ color: "#6b5d8a", fontFamily: "var(--font-body)", letterSpacing: "0.15em" }} className="text-xs uppercase mb-4">{t("gallery.portfolio")}</p>
          <h1 style={{ fontFamily: "var(--font-display)", color: "#f0e8d8", fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 500 }} className="mb-3">{t("gallery.title")}</h1>
          <p style={{ color: "#9a8a72", fontFamily: "var(--font-body)" }} className="text-sm">{t("gallery.sub")}</p>
        </motion.div>

        <div className="flex justify-center mb-12">
          <div style={{ background: "#1a1610", border: "1px solid rgba(201,169,110,0.15)" }} className="flex rounded-full p-1 gap-1">
            {[
              { key: "photos" as const, label: t("gallery.tabPhotos"), icon: ImageIcon },
              { key: "videos" as const, label: t("gallery.tabVideos"), icon: Film },
            ].map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                style={{
                  background: tab === key ? (key === "photos" ? "rgba(201,169,110,0.2)" : "rgba(107,93,138,0.2)") : "transparent",
                  color: tab === key ? (key === "photos" ? "#c9a96e" : "#8a7ab0") : "#9a8a72",
                  fontFamily: "var(--font-body)",
                  letterSpacing: "0.08em",
                }}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs uppercase tracking-wider transition-all"
              >
                <Icon size={13} />
                {label}
              </button>
            ))}
          </div>
        </div>

        {tab === "photos" && (
          <div className="grid md:grid-cols-3 gap-6">
            {PHOTO_GALLERY.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)}>
                <div style={{ background: "#1a1610", border: "1px solid rgba(201,169,110,0.12)" }} className="rounded-2xl overflow-hidden p-3 hover:border-[rgba(201,169,110,0.3)] transition-colors">
                  <div className="relative rounded-xl overflow-hidden" style={{ aspectRatio: "3/4" }}>
                    <Image src={hovered === i ? item.after : item.before} alt="" fill className="object-cover transition-all duration-700" style={hovered !== i ? { filter: "sepia(45%) contrast(85%) brightness(75%)" } : undefined} />
                    <div className="absolute inset-0 flex items-end justify-between p-3" style={{ background: "linear-gradient(to top, rgba(13,11,9,0.8) 0%, transparent 60%)" }}>
                      <span style={{ background: hovered === i ? "rgba(201,169,110,0.9)" : "rgba(13,11,9,0.7)", color: hovered === i ? "#0d0b09" : "#9a8a72", fontFamily: "var(--font-body)", fontSize: "0.6rem" }} className="px-2.5 py-1 rounded-full uppercase tracking-wider font-medium">
                        {hovered === i ? t("gallery.after") : t("gallery.before")}
                      </span>
                      <span style={{ color: "rgba(201,169,110,0.5)", fontFamily: "var(--font-mono)" }} className="text-xs">{item.date}</span>
                    </div>
                  </div>
                  <div className="pt-3 px-1 pb-1">
                    <p style={{ color: "#9a8a72", fontFamily: "var(--font-display)", fontStyle: "italic" }} className="text-xs">{t(item.captionKey)}</p>
                    <p style={{ color: "rgba(201,169,110,0.4)", fontFamily: "var(--font-body)" }} className="text-xs mt-0.5">{t("gallery.hoverHint")}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {tab === "videos" && (
          <div className="max-w-4xl mx-auto">
            {VIDEO_GALLERY.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <div style={{ background: "#1a1610", border: "1px solid rgba(107,93,138,0.2)" }} className="rounded-2xl overflow-hidden p-3 hover:border-[rgba(107,93,138,0.45)] transition-colors group">
                  <div className="relative rounded-xl overflow-hidden" style={{ aspectRatio: "16/9", background: "#0d0b09" }}>
                    <video src={item.video} poster={item.img} className="w-full h-full object-contain" controls playsInline loop />
                    <div className="absolute top-3 left-3">
                      <span style={{ background: "rgba(107,93,138,0.85)", color: "#f0e8d8", fontFamily: "var(--font-body)", fontSize: "0.6rem" }} className="flex items-center gap-1.5 px-3 py-1 rounded-full uppercase tracking-wider">
                        <Film size={9} /> {t("gallery.cinematicBadge")}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-3 right-3">
                      <p style={{ color: "#f0e8d8", fontFamily: "var(--font-display)", fontStyle: "italic" }} className="text-xs">{t("gallery.coupleCaption")}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-center mt-16">
          <p style={{ color: "#9a8a72", fontFamily: "var(--font-display)", fontStyle: "italic" }} className="text-sm mb-6">{t("gallery.cta")}</p>
          <Link href="/upload" style={{ background: "linear-gradient(135deg, #c9a96e 0%, #a07850 100%)", color: "#0d0b09", fontFamily: "var(--font-body)", letterSpacing: "0.08em" }} className="inline-block px-10 py-4 rounded-full text-sm uppercase tracking-widest font-medium hover:opacity-90 transition-opacity">
            {t("landing.hero.ctaPhoto")}
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
