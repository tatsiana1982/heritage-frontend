import { useState } from "react";
import { motion } from "motion/react";
import { useLang } from "./LanguageContext";
import { TKeys } from "./translations";
import { Film, ImageIcon } from "lucide-react";

type Screen = "landing" | "upload" | "processing" | "result" | "payment" | "gallery";

interface GalleryPageProps {
  onNavigate: (screen: Screen) => void;
}

const PHOTO_GALLERY: { before: string; after: string; caption_key: TKeys; date: string }[] = [
  {
    before: "https://images.unsplash.com/photo-1629470937879-8fae506df8fb?w=400&h=520&fit=crop&auto=format",
    after: "https://images.unsplash.com/photo-1778165489281-3ee7b0b148ec?w=400&h=520&fit=crop&auto=format",
    caption_key: "gallery_caption1",
    date: "1924",
  },
  {
    before: "https://images.unsplash.com/photo-1600713715733-cba308d9301c?w=400&h=520&fit=crop&auto=format",
    after: "https://images.unsplash.com/photo-1587483169491-8db3935b2988?w=400&h=520&fit=crop&auto=format",
    caption_key: "gallery_caption2",
    date: "1952",
  },
  {
    before: "https://images.unsplash.com/photo-1757620227646-ab3cbe6d142e?w=400&h=520&fit=crop&auto=format",
    after: "https://images.unsplash.com/photo-1602102343512-13a7022f10a3?w=400&h=520&fit=crop&auto=format",
    caption_key: "gallery_caption3",
    date: "c. 1890",
  },
];

const VIDEO_GALLERY: { img: string; caption_key: TKeys }[] = [
  {
    img: "https://images.unsplash.com/photo-1619732893397-999512a4727a?w=500&h=800&fit=crop&auto=format",
    caption_key: "gallery_couple_caption",
  },
  {
    img: "https://images.unsplash.com/photo-1612943443859-9e3a88841767?w=500&h=800&fit=crop&auto=format",
    caption_key: "gallery_couple_caption",
  },
];

export function GalleryPage({ onNavigate }: GalleryPageProps) {
  const { tr } = useLang();
  const [tab, setTab] = useState<"photos" | "videos">("photos");
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div style={{ background: "#0d0b09", minHeight: "100vh" }} className="pt-24 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-14"
        >
          <p style={{ color: "#6b5d8a", fontFamily: "var(--font-body)", letterSpacing: "0.15em" }} className="text-xs uppercase mb-4">
            Portfolio
          </p>
          <h1
            style={{ fontFamily: "var(--font-display)", color: "#f0e8d8", fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 500 }}
            className="mb-3"
          >
            {tr("gallery_title")}
          </h1>
          <p style={{ color: "#9a8a72", fontFamily: "var(--font-body)" }} className="text-sm">
            {tr("gallery_sub")}
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div
            style={{ background: "#1a1610", border: "1px solid rgba(201,169,110,0.15)" }}
            className="flex rounded-full p-1 gap-1"
          >
            {[
              { key: "photos" as const, label: tr("gallery_tab_photos"), icon: ImageIcon },
              { key: "videos" as const, label: tr("gallery_tab_videos"), icon: Film },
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

        {/* Photos */}
        {tab === "photos" && (
          <div className="grid md:grid-cols-3 gap-6">
            {PHOTO_GALLERY.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group"
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              >
                <div
                  style={{ background: "#1a1610", border: "1px solid rgba(201,169,110,0.12)" }}
                  className="rounded-2xl overflow-hidden p-3 hover:border-[rgba(201,169,110,0.3)] transition-colors"
                >
                  <div className="relative rounded-xl overflow-hidden" style={{ aspectRatio: "3/4" }}>
                    <motion.img
                      src={hovered === i ? item.after : item.before}
                      alt={`Gallery item ${i + 1}`}
                      className="w-full h-full object-cover transition-all duration-700"
                      style={hovered !== i ? { filter: "sepia(45%) contrast(85%) brightness(75%)" } : {}}
                    />
                    {/* Hover overlay */}
                    <div
                      className="absolute inset-0 flex items-end justify-between p-3 transition-opacity"
                      style={{ background: "linear-gradient(to top, rgba(13,11,9,0.8) 0%, transparent 60%)" }}
                    >
                      <span
                        style={{
                          background: hovered === i ? "rgba(201,169,110,0.9)" : "rgba(13,11,9,0.7)",
                          color: hovered === i ? "#0d0b09" : "#9a8a72",
                          fontFamily: "var(--font-body)",
                          fontSize: "0.6rem",
                        }}
                        className="px-2.5 py-1 rounded-full uppercase tracking-wider font-medium transition-all"
                      >
                        {hovered === i ? tr("gallery_after") : tr("gallery_before")}
                      </span>
                      <span style={{ color: "rgba(201,169,110,0.5)", fontFamily: "var(--font-mono)" }} className="text-xs">
                        {item.date}
                      </span>
                    </div>
                  </div>
                  <div className="pt-3 px-1 pb-1">
                    <p style={{ color: "#9a8a72", fontFamily: "var(--font-display)", fontStyle: "italic" }} className="text-xs">
                      {tr(item.caption_key)}
                    </p>
                    <p style={{ color: "rgba(201,169,110,0.4)", fontFamily: "var(--font-body)" }} className="text-xs mt-0.5">
                      Hover to reveal restoration
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Videos */}
        {tab === "videos" && (
          <div className="grid sm:grid-cols-2 gap-8 max-w-2xl mx-auto">
            {VIDEO_GALLERY.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <div
                  style={{ background: "#1a1610", border: "1px solid rgba(107,93,138,0.2)" }}
                  className="rounded-2xl overflow-hidden p-3 hover:border-[rgba(107,93,138,0.45)] transition-colors group"
                >
                  <div className="relative rounded-xl overflow-hidden" style={{ aspectRatio: "9/16" }}>
                    <img
                      src={item.img}
                      alt="Cinematic couple video preview"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div style={{ background: "linear-gradient(to bottom, transparent 40%, rgba(13,11,9,0.8) 100%)" }} className="absolute inset-0" />
                    {/* Play button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div
                        style={{
                          width: 52,
                          height: 52,
                          background: "rgba(201,169,110,0.9)",
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <div style={{ width: 0, height: 0, borderTop: "8px solid transparent", borderBottom: "8px solid transparent", borderLeft: "14px solid #0d0b09", marginLeft: 3 }} />
                      </div>
                    </div>
                    {/* Label */}
                    <div className="absolute top-3 left-3">
                      <span
                        style={{ background: "rgba(107,93,138,0.85)", color: "#f0e8d8", fontFamily: "var(--font-body)", fontSize: "0.6rem" }}
                        className="flex items-center gap-1.5 px-3 py-1 rounded-full uppercase tracking-wider"
                      >
                        <Film size={9} /> 8K Cinematic
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-3 right-3">
                      <p style={{ color: "#f0e8d8", fontFamily: "var(--font-display)", fontStyle: "italic" }} className="text-xs">
                        {tr("gallery_couple_caption")}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16"
        >
          <p style={{ color: "#9a8a72", fontFamily: "var(--font-display)", fontStyle: "italic" }} className="text-sm mb-6">
            Your memory could be next.
          </p>
          <button
            onClick={() => onNavigate("upload")}
            style={{
              background: "linear-gradient(135deg, #c9a96e 0%, #a07850 100%)",
              color: "#0d0b09",
              fontFamily: "var(--font-body)",
              letterSpacing: "0.08em",
            }}
            className="px-10 py-4 rounded-full text-sm uppercase tracking-widest font-medium hover:opacity-90 transition-opacity"
          >
            {tr("hero_cta_photo")}
          </button>
        </motion.div>
      </div>
    </div>
  );
}
