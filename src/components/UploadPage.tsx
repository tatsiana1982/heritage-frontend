"use client";

import { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion } from "motion/react";
import { Upload, ImageIcon, Users, ArrowRight, X } from "lucide-react";
import { useLanguageStore } from "@/store/language";
import { uploadFiles } from "@/lib/api";
import { EXAMPLE_ASSETS } from "@/lib/examples";
import { mergePortraits } from "@/lib/mergePortraits";

type CoupleUploadMode = "together" | "separate";
type VideoAspectRatio = "9:16" | "16:9";

function DropZone({
  label,
  hint,
  icon: Icon,
  files,
  onFiles,
  multiple,
  maxFiles = 1,
  accent,
  browseLabel,
  compact,
}: {
  label: string;
  hint: string;
  icon: React.ElementType;
  files: File[];
  onFiles: (files: File[]) => void;
  multiple?: boolean;
  maxFiles?: number;
  accent: string;
  browseLabel: string;
  compact?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const applyFiles = useCallback(
    (picked: File[]) => {
      if (!picked.length) return;
      if (multiple) {
        const merged = [...files, ...picked].slice(0, maxFiles);
        onFiles(merged);
      } else {
        onFiles([picked[0]]);
      }
    },
    [files, maxFiles, multiple, onFiles]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const dropped = Array.from(e.dataTransfer.files).filter((f) => f.type.startsWith("image/"));
      if (dropped.length) applyFiles(dropped);
    },
    [applyFiles]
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
      className={`rounded-2xl flex flex-col items-center justify-center gap-4 relative group hover:border-[rgba(201,169,110,0.45)] ${compact ? "p-4 min-h-40" : "p-8 min-h-52"}`}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple={multiple}
        className="hidden"
        onChange={(e) => {
          const picked = Array.from(e.target.files ?? []);
          if (picked.length) applyFiles(picked);
          e.target.value = "";
        }}
      />
      {files.length === 0 ? (
        <>
          <div style={{ background: `${accent}20`, border: `1px solid ${accent}40` }} className={`${compact ? "w-10 h-10" : "w-14 h-14"} rounded-full flex items-center justify-center`}>
            <Icon size={compact ? 18 : 22} style={{ color: accent }} />
          </div>
          <div className="text-center">
            <p style={{ color: "#f0e8d8", fontFamily: "var(--font-display)", fontWeight: 500 }} className={`${compact ? "text-sm" : "text-base"} mb-1`}>{label}</p>
            {!compact && <p style={{ color: "#9a8a72", fontFamily: "var(--font-body)" }} className="text-sm">{hint}</p>}
          </div>
          <div style={{ background: `${accent}15`, color: accent, fontFamily: "var(--font-body)", letterSpacing: "0.08em", border: `1px solid ${accent}30` }} className="flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase mt-1">
            <Upload size={12} /> {browseLabel}
          </div>
        </>
      ) : (
        <div className={`w-full ${compact ? "grid grid-cols-1" : "grid grid-cols-2 sm:grid-cols-3"} gap-3`}>
          {files.map((f, i) => (
            <div key={i} className="relative rounded-xl overflow-hidden" style={{ aspectRatio: "3/4" }}>
              <img src={URL.createObjectURL(f)} alt={f.name} className="w-full h-full object-cover" />
              <button
                onClick={(e) => { e.stopPropagation(); onFiles(files.filter((_, idx) => idx !== i)); }}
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

export function UploadPage() {
  const { t, lang } = useLanguageStore();
  const router = useRouter();
  const [photoFiles, setPhotoFiles] = useState<File[]>([]);
  const [coupleMode, setCoupleMode] = useState<CoupleUploadMode>("together");
  const [videoAspectRatio, setVideoAspectRatio] = useState<VideoAspectRatio>("16:9");
  const [coupleTogetherFiles, setCoupleTogetherFiles] = useState<File[]>([]);
  const [person1Files, setPerson1Files] = useState<File[]>([]);
  const [person2Files, setPerson2Files] = useState<File[]>([]);
  const [loading, setLoading] = useState<"photo" | "video" | null>(null);
  const [error, setError] = useState("");

  const coupleReady =
    coupleMode === "together"
      ? coupleTogetherFiles.length === 1
      : person1Files.length === 1 && person2Files.length === 1;

  const handleUpload = async (mode: "photo" | "video") => {
    let files: File[] = [];
    if (mode === "photo") {
      files = photoFiles;
    } else if (coupleMode === "together") {
      files = coupleTogetherFiles;
    } else {
      if (person1Files.length !== 1 || person2Files.length !== 1) {
        setError(t("upload.coupleNeedTwo"));
        return;
      }
      try {
        files = [await mergePortraits(person1Files[0], person2Files[0])];
      } catch {
        setError(t("upload.uploadError"));
        return;
      }
    }

    if (!files.length) return;

    setLoading(mode);
    setError("");
    try {
      const formData = new FormData();
      formData.append("mode", mode);
      if (mode === "video") {
        formData.append("videoAspectRatio", videoAspectRatio);
      }
      files.forEach((f) => formData.append("files", f));
      const result = await uploadFiles(formData, lang);
      sessionStorage.setItem("heritage_jobId", result.jobId);
      sessionStorage.setItem("heritage_mode", mode);
      if (mode === "video") {
        sessionStorage.setItem("heritage_videoAspect", videoAspectRatio);
      }
      router.push(`/payment?jobId=${result.jobId}&mode=${mode}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : t("upload.uploadError"));
    } finally {
      setLoading(null);
    }
  };

  const examples = [
    { before: EXAMPLE_ASSETS.cracked.before, after: EXAMPLE_ASSETS.cracked.after, label: t("upload.example1") },
    { before: EXAMPLE_ASSETS.painting.before, after: EXAMPLE_ASSETS.painting.after, label: t("upload.example2") },
  ];

  return (
    <div style={{ background: "#0d0b09", minHeight: "100vh" }} className="pt-24 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <p style={{ color: "#6b5d8a", fontFamily: "var(--font-body)", letterSpacing: "0.15em" }} className="text-xs uppercase mb-4">{t("upload.label")}</p>
          <h1 style={{ fontFamily: "var(--font-display)", color: "#f0e8d8", fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 500 }} className="mb-4">{t("upload.title")}</h1>
          <p style={{ color: "#9a8a72", fontFamily: "var(--font-body)" }} className="text-sm">{t("upload.sub")}</p>
        </motion.div>

        {error && (
          <p style={{ color: "#c0392b", fontFamily: "var(--font-body)" }} className="text-center text-sm mb-6">{error}</p>
        )}

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <div className="flex items-center gap-3 mb-4">
              <div style={{ background: "rgba(201,169,110,0.15)", border: "1px solid rgba(201,169,110,0.3)" }} className="w-8 h-8 rounded-full flex items-center justify-center">
                <ImageIcon size={14} style={{ color: "#c9a96e" }} />
              </div>
              <span style={{ color: "#f0e8d8", fontFamily: "var(--font-display)", fontWeight: 500 }}>{t("upload.photoLabel")}</span>
              <span style={{ background: "rgba(201,169,110,0.15)", color: "#c9a96e", fontFamily: "var(--font-body)", fontSize: "0.65rem" }} className="ml-auto px-2.5 py-1 rounded-full uppercase tracking-wider">$2</span>
            </div>
            <DropZone label={t("upload.photoLabel")} hint={t("upload.photoHint")} icon={Upload} files={photoFiles} onFiles={setPhotoFiles} accent="#c9a96e" browseLabel={t("upload.browseFiles")} />
            <button
              onClick={() => handleUpload("photo")}
              disabled={photoFiles.length === 0 || loading !== null}
              style={{
                background: photoFiles.length > 0 ? "linear-gradient(135deg, #c9a96e 0%, #a07850 100%)" : "rgba(201,169,110,0.1)",
                color: photoFiles.length > 0 ? "#0d0b09" : "#9a8a72",
                fontFamily: "var(--font-body)",
                letterSpacing: "0.08em",
                cursor: photoFiles.length > 0 && !loading ? "pointer" : "not-allowed",
              }}
              className="w-full mt-4 py-3.5 rounded-xl text-sm uppercase tracking-wider font-medium flex items-center justify-center gap-2"
            >
              {loading === "photo" ? t("upload.uploading") : t("upload.btnPhoto")} <ArrowRight size={14} />
            </button>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <div className="flex items-center gap-3 mb-4">
              <div style={{ background: "rgba(107,93,138,0.15)", border: "1px solid rgba(107,93,138,0.3)" }} className="w-8 h-8 rounded-full flex items-center justify-center">
                <Users size={14} style={{ color: "#8a7ab0" }} />
              </div>
              <span style={{ color: "#f0e8d8", fontFamily: "var(--font-display)", fontWeight: 500 }}>{t("upload.coupleLabel")}</span>
              <span style={{ background: "rgba(107,93,138,0.15)", color: "#8a7ab0", fontFamily: "var(--font-body)", fontSize: "0.65rem" }} className="ml-auto px-2.5 py-1 rounded-full uppercase tracking-wider">$5</span>
            </div>

            <div className="flex gap-2 mb-4">
              {([
                { key: "together" as const, label: t("upload.coupleModeTogether") },
                { key: "separate" as const, label: t("upload.coupleModeSeparate") },
              ]).map(({ key, label }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setCoupleMode(key);
                    setError("");
                  }}
                  style={{
                    background: coupleMode === key ? "rgba(107,93,138,0.25)" : "rgba(107,93,138,0.08)",
                    color: coupleMode === key ? "#f0e8d8" : "#9a8a72",
                    border: `1px solid ${coupleMode === key ? "rgba(107,93,138,0.5)" : "rgba(107,93,138,0.2)"}`,
                    fontFamily: "var(--font-body)",
                    letterSpacing: "0.06em",
                  }}
                  className="flex-1 py-2.5 px-3 rounded-xl text-xs uppercase tracking-wider transition-all"
                >
                  {label}
                </button>
              ))}
            </div>

            <p style={{ color: "#9a8a72", fontFamily: "var(--font-body)", letterSpacing: "0.08em" }} className="text-xs uppercase mb-2 mt-1">
              {t("upload.coupleFormatLabel")}
            </p>
            <div className="flex gap-2 mb-4">
              {([
                { key: "16:9" as const, label: t("upload.coupleFormatHorizontal") },
                { key: "9:16" as const, label: t("upload.coupleFormatVertical") },
              ]).map(({ key, label }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setVideoAspectRatio(key)}
                  style={{
                    background: videoAspectRatio === key ? "rgba(107,93,138,0.25)" : "rgba(107,93,138,0.08)",
                    color: videoAspectRatio === key ? "#f0e8d8" : "#9a8a72",
                    border: `1px solid ${videoAspectRatio === key ? "rgba(107,93,138,0.5)" : "rgba(107,93,138,0.2)"}`,
                    fontFamily: "var(--font-body)",
                    letterSpacing: "0.06em",
                  }}
                  className="flex-1 py-2.5 px-3 rounded-xl text-xs uppercase tracking-wider transition-all"
                >
                  {label}
                </button>
              ))}
            </div>

            {coupleMode === "together" ? (
              <DropZone
                label={t("upload.coupleLabel")}
                hint={t("upload.coupleHintTogether")}
                icon={Users}
                files={coupleTogetherFiles}
                onFiles={setCoupleTogetherFiles}
                accent="#8a7ab0"
                browseLabel={t("upload.browseFiles")}
              />
            ) : (
              <>
                <p style={{ color: "#9a8a72", fontFamily: "var(--font-body)" }} className="text-sm mb-3">{t("upload.coupleHintSeparate")}</p>
                <div className="grid grid-cols-2 gap-3">
                  <DropZone
                    label={t("upload.couplePerson1")}
                    hint=""
                    icon={Users}
                    files={person1Files}
                    onFiles={setPerson1Files}
                    accent="#8a7ab0"
                    browseLabel={t("upload.browseFiles")}
                    compact
                  />
                  <DropZone
                    label={t("upload.couplePerson2")}
                    hint=""
                    icon={Users}
                    files={person2Files}
                    onFiles={setPerson2Files}
                    accent="#8a7ab0"
                    browseLabel={t("upload.browseFiles")}
                    compact
                  />
                </div>
              </>
            )}

            <button
              onClick={() => handleUpload("video")}
              disabled={!coupleReady || loading !== null}
              style={{
                background: coupleReady ? "rgba(107,93,138,0.9)" : "rgba(107,93,138,0.1)",
                color: coupleReady ? "#f0e8d8" : "#9a8a72",
                fontFamily: "var(--font-body)",
                letterSpacing: "0.08em",
                cursor: coupleReady && !loading ? "pointer" : "not-allowed",
              }}
              className="w-full mt-4 py-3.5 rounded-xl text-sm uppercase tracking-wider font-medium flex items-center justify-center gap-2"
            >
              {loading === "video" ? t("upload.uploading") : t("upload.btnVideo")} <ArrowRight size={14} />
            </button>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <p style={{ color: "#9a8a72", fontFamily: "var(--font-body)", letterSpacing: "0.12em" }} className="text-xs uppercase mb-6 text-center">{t("upload.examples")}</p>
          <div className="grid sm:grid-cols-2 gap-6">
            {examples.map((ex, i) => (
              <div key={i} style={{ background: "#1a1610", border: "1px solid rgba(201,169,110,0.12)" }} className="rounded-2xl overflow-hidden p-4">
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div className="relative rounded-xl overflow-hidden" style={{ aspectRatio: "3/4" }}>
                    <Image src={ex.before} alt="" fill className="object-cover" style={{ filter: "sepia(50%) contrast(85%) brightness(75%)" }} />
                    <div className="absolute bottom-2 left-2">
                      <span style={{ background: "rgba(13,11,9,0.7)", color: "#9a8a72", fontSize: "0.6rem", fontFamily: "var(--font-body)" }} className="px-2 py-0.5 rounded-full uppercase tracking-wider">{t("upload.before")}</span>
                    </div>
                  </div>
                  <div className="relative rounded-xl overflow-hidden" style={{ aspectRatio: "3/4" }}>
                    <Image src={ex.after} alt="" fill className="object-cover" />
                    <div className="absolute bottom-2 left-2">
                      <span style={{ background: "rgba(201,169,110,0.9)", color: "#0d0b09", fontSize: "0.6rem", fontFamily: "var(--font-body)" }} className="px-2 py-0.5 rounded-full uppercase tracking-wider font-medium">{t("upload.after")}</span>
                    </div>
                  </div>
                </div>
                <p style={{ color: "#9a8a72", fontFamily: "var(--font-display)", fontStyle: "italic" }} className="text-xs text-center">{ex.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
