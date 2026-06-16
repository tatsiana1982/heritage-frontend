import { useState, useRef, useCallback } from "react";
import { motion } from "motion/react";
import { useLang } from "./LanguageContext";
import { Upload, ImageIcon, Users, ArrowRight, X } from "lucide-react";

type Screen = "landing" | "upload" | "processing" | "result" | "payment" | "gallery";

interface UploadPageProps {
  onNavigate: (screen: Screen, mode?: "photo" | "video") => void;
}

const BEFORE_AFTER = [
  {
    before: "https://images.unsplash.com/photo-1629470937879-8fae506df8fb?w=300&h=380&fit=crop&auto=format",
    after: "https://images.unsplash.com/photo-1778165489281-3ee7b0b148ec?w=300&h=380&fit=crop&auto=format",
    label: "1920s portrait",
  },
  {
    before: "https://images.unsplash.com/photo-1600713715733-cba308d9301c?w=300&h=380&fit=crop&auto=format",
    after: "https://images.unsplash.com/photo-1602102343512-13a7022f10a3?w=300&h=380&fit=crop&auto=format",
    label: "Antique painting",
  },
];

function DropZone({
  label,
  hint,
  icon: Icon,
  files,
  onFiles,
  multiple,
  accent,
}: {
  label: string;
  hint: string;
  icon: React.ElementType;
  files: File[];
  onFiles: (files: File[]) => void;
  multiple?: boolean;
  accent: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const dropped = Array.from(e.dataTransfer.files).filter((f) =>
        f.type.startsWith("image/")
      );
      if (dropped.length) onFiles(multiple ? dropped : [dropped[0]]);
    },
    [multiple, onFiles]
  );

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
      style={{
        background: dragging ? "rgba(201,169,110,0.06)" : "#1a1610",
        border: `1.5px dashed ${dragging ? accent : "rgba(201,169,110,0.25)"}`,
        transition: "all 0.2s",
        cursor: "pointer",
      }}
      className="rounded-2xl p-8 flex flex-col items-center justify-center gap-4 min-h-52 relative group hover:border-[rgba(201,169,110,0.45)]"
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple={multiple}
        className="hidden"
        onChange={(e) => {
          const picked = Array.from(e.target.files ?? []);
          if (picked.length) onFiles(multiple ? picked : [picked[0]]);
        }}
      />

      {files.length === 0 ? (
        <>
          <div
            style={{ background: `${accent}20`, border: `1px solid ${accent}40` }}
            className="w-14 h-14 rounded-full flex items-center justify-center"
          >
            <Icon size={22} style={{ color: accent }} />
          </div>
          <div className="text-center">
            <p style={{ color: "#f0e8d8", fontFamily: "var(--font-display)", fontWeight: 500 }} className="text-base mb-1">
              {label}
            </p>
            <p style={{ color: "#9a8a72", fontFamily: "var(--font-body)" }} className="text-sm">
              {hint}
            </p>
          </div>
          <div
            style={{
              background: `${accent}15`,
              color: accent,
              fontFamily: "var(--font-body)",
              letterSpacing: "0.08em",
              border: `1px solid ${accent}30`,
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase mt-1"
          >
            <Upload size={12} /> Browse Files
          </div>
        </>
      ) : (
        <div className="w-full grid grid-cols-2 sm:grid-cols-3 gap-3">
          {files.map((f, i) => (
            <div key={i} className="relative rounded-xl overflow-hidden" style={{ aspectRatio: "3/4" }}>
              <img
                src={URL.createObjectURL(f)}
                alt={f.name}
                className="w-full h-full object-cover"
              />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onFiles(files.filter((_, idx) => idx !== i));
                }}
                style={{ background: "rgba(13,11,9,0.8)" }}
                className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full flex items-center justify-center"
              >
                <X size={10} style={{ color: "#f0e8d8" }} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function UploadPage({ onNavigate }: UploadPageProps) {
  const { tr } = useLang();
  const [photoFiles, setPhotoFiles] = useState<File[]>([]);
  const [coupleFiles, setCoupleFiles] = useState<File[]>([]);

  return (
    <div style={{ background: "#0d0b09", minHeight: "100vh" }} className="pt-24 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <p style={{ color: "#6b5d8a", fontFamily: "var(--font-body)", letterSpacing: "0.15em" }} className="text-xs uppercase mb-4">
            Upload
          </p>
          <h1
            style={{ fontFamily: "var(--font-display)", color: "#f0e8d8", fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 500 }}
            className="mb-4"
          >
            {tr("upload_title")}
          </h1>
          <p style={{ color: "#9a8a72", fontFamily: "var(--font-body)" }} className="text-sm">
            {tr("upload_sub")}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Photo restoration */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div style={{ background: "rgba(201,169,110,0.15)", border: "1px solid rgba(201,169,110,0.3)" }} className="w-8 h-8 rounded-full flex items-center justify-center">
                <ImageIcon size={14} style={{ color: "#c9a96e" }} />
              </div>
              <span style={{ color: "#f0e8d8", fontFamily: "var(--font-display)", fontWeight: 500 }}>
                {tr("upload_photo_label")}
              </span>
              <span style={{ background: "rgba(201,169,110,0.15)", color: "#c9a96e", fontFamily: "var(--font-body)", fontSize: "0.65rem" }} className="ml-auto px-2.5 py-1 rounded-full uppercase tracking-wider">
                $2
              </span>
            </div>
            <DropZone
              label={tr("upload_photo_label")}
              hint={tr("upload_photo_hint")}
              icon={Upload}
              files={photoFiles}
              onFiles={setPhotoFiles}
              accent="#c9a96e"
            />
            <button
              onClick={() => onNavigate("payment", "photo")}
              disabled={photoFiles.length === 0}
              style={{
                background: photoFiles.length > 0
                  ? "linear-gradient(135deg, #c9a96e 0%, #a07850 100%)"
                  : "rgba(201,169,110,0.1)",
                color: photoFiles.length > 0 ? "#0d0b09" : "#9a8a72",
                fontFamily: "var(--font-body)",
                letterSpacing: "0.08em",
                cursor: photoFiles.length > 0 ? "pointer" : "not-allowed",
              }}
              className="w-full mt-4 py-3.5 rounded-xl text-sm uppercase tracking-wider font-medium flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
            >
              {tr("upload_btn_photo")} <ArrowRight size={14} />
            </button>
          </motion.div>

          {/* Couple video */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div style={{ background: "rgba(107,93,138,0.15)", border: "1px solid rgba(107,93,138,0.3)" }} className="w-8 h-8 rounded-full flex items-center justify-center">
                <Users size={14} style={{ color: "#8a7ab0" }} />
              </div>
              <span style={{ color: "#f0e8d8", fontFamily: "var(--font-display)", fontWeight: 500 }}>
                {tr("upload_couple_label")}
              </span>
              <span style={{ background: "rgba(107,93,138,0.15)", color: "#8a7ab0", fontFamily: "var(--font-body)", fontSize: "0.65rem" }} className="ml-auto px-2.5 py-1 rounded-full uppercase tracking-wider">
                $5
              </span>
            </div>
            <DropZone
              label={tr("upload_couple_label")}
              hint={tr("upload_couple_hint")}
              icon={Users}
              files={coupleFiles}
              onFiles={setCoupleFiles}
              multiple
              accent="#8a7ab0"
            />
            <button
              onClick={() => onNavigate("payment", "video")}
              disabled={coupleFiles.length < 1}
              style={{
                background: coupleFiles.length > 0
                  ? "rgba(107,93,138,0.9)"
                  : "rgba(107,93,138,0.1)",
                color: coupleFiles.length > 0 ? "#f0e8d8" : "#9a8a72",
                fontFamily: "var(--font-body)",
                letterSpacing: "0.08em",
                cursor: coupleFiles.length > 0 ? "pointer" : "not-allowed",
              }}
              className="w-full mt-4 py-3.5 rounded-xl text-sm uppercase tracking-wider font-medium flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
            >
              {tr("upload_btn_video")} <ArrowRight size={14} />
            </button>
          </motion.div>
        </div>

        {/* Example transformations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <p style={{ color: "#9a8a72", fontFamily: "var(--font-body)", letterSpacing: "0.12em" }} className="text-xs uppercase mb-6 text-center">
            {tr("upload_examples")}
          </p>
          <div className="grid sm:grid-cols-2 gap-6">
            {BEFORE_AFTER.map((ex, i) => (
              <div
                key={i}
                style={{ background: "#1a1610", border: "1px solid rgba(201,169,110,0.12)" }}
                className="rounded-2xl overflow-hidden p-4"
              >
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div className="relative rounded-xl overflow-hidden" style={{ aspectRatio: "3/4" }}>
                    <img
                      src={ex.before}
                      alt="Before restoration"
                      className="w-full h-full object-cover"
                      style={{ filter: "sepia(50%) contrast(85%) brightness(75%)" }}
                    />
                    <div className="absolute bottom-2 left-2">
                      <span style={{ background: "rgba(13,11,9,0.7)", color: "#9a8a72", fontSize: "0.6rem", fontFamily: "var(--font-body)" }} className="px-2 py-0.5 rounded-full uppercase tracking-wider">
                        Before
                      </span>
                    </div>
                  </div>
                  <div className="relative rounded-xl overflow-hidden" style={{ aspectRatio: "3/4" }}>
                    <img
                      src={ex.after}
                      alt="After restoration"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-2 left-2">
                      <span style={{ background: "rgba(201,169,110,0.9)", color: "#0d0b09", fontSize: "0.6rem", fontFamily: "var(--font-body)" }} className="px-2 py-0.5 rounded-full uppercase tracking-wider font-medium">
                        After
                      </span>
                    </div>
                  </div>
                </div>
                <p style={{ color: "#9a8a72", fontFamily: "var(--font-display)", fontStyle: "italic" }} className="text-xs text-center">
                  {ex.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
