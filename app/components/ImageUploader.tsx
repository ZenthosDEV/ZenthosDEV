"use client";

import { useRef, useState, type DragEvent } from "react";
import { ExternalLink, Loader2, Trash2, Upload } from "lucide-react";
import { notoSerif } from "@/app/fonts/fonts";
import type { NewsImageDTO } from "@/app/lib/news-validation";
import { compressImage } from "@/app/lib/compress-image";

interface ImageUploaderProps {
  label: string;
  helperText?: string;
  onUploaded: (image: NewsImageDTO) => void;
  existingImage?: NewsImageDTO | null;
  onRemove?: () => void;
  onAltChange?: (alt: string) => void;
  compact?: boolean;
}

const ImageUploader = ({
  label,
  helperText = "PNG, JPG, WebP, or GIF up to 10 MB. Hosted via ImgBB.",
  onUploaded,
  existingImage,
  onRemove,
  onAltChange,
  compact = false,
}: ImageUploaderProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadingName, setUploadingName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const uploadFile = async (file: File) => {
    setError(null);
    setIsUploading(true);
    setUploadingName(file.name);

    try {
      const formData = new FormData();
      formData.append("file", await compressImage(file));

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      const data = (await res.json()) as Partial<NewsImageDTO> & { error?: string };
      if (!res.ok || !data.url) {
        throw new Error(data.error ?? "Upload failed. Please try again.");
      }

      onUploaded({
        url: data.url,
        displayUrl: data.displayUrl,
        thumbUrl: data.thumbUrl,
        deleteUrl: data.deleteUrl,
        alt: file.name.replace(/\.[^/.]+$/, "").replace(/[-_]+/g, " "),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setIsUploading(false);
      setUploadingName(null);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const handleFiles = (files: FileList | null) => {
    const file = files?.[0];
    if (!file) return;
    void uploadFile(file);
  };

  const handleDrop = (event: DragEvent<HTMLButtonElement>) => {
    event.preventDefault();
    setIsDragging(false);
    handleFiles(event.dataTransfer.files);
  };

  return (
    <div className="flex flex-col gap-2">
      <span className={`${notoSerif.className} text-sm text-ivory/85`}>{label}</span>

      {existingImage ? (
        <div className="surface rounded-2xl p-3 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={existingImage.displayUrl ?? existingImage.url}
            alt={existingImage.alt || label}
            className="w-full sm:w-40 aspect-video rounded-xl border border-gold/25 object-cover shadow-lg shadow-black/60 shrink-0"
          />
          <div className="flex-1 min-w-0 flex flex-col gap-2 w-full">
            {onAltChange && (
              <label className="flex flex-col gap-1">
                <span className="text-[11px] uppercase tracking-widest text-ivory/55">
                  Alt Text
                </span>
                <input
                  type="text"
                  value={existingImage.alt}
                  onChange={(e) => onAltChange(e.target.value)}
                  placeholder="Describe the image..."
                  className="w-full rounded-xl border border-ivory/15 bg-black/40 px-3 py-2 text-sm text-ivory placeholder:text-ivory/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                />
              </label>
            )}
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                disabled={isUploading}
                className="inline-flex items-center gap-1 rounded text-gold hover:text-ivory transition-colors cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <Upload size={13} aria-hidden="true" />
                Replace
              </button>
              {existingImage.deleteUrl && (
                <a
                  href={existingImage.deleteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded text-ivory/60 hover:text-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  title="ImgBB requires manual confirmation in the browser to delete uploaded files."
                >
                  <ExternalLink size={13} aria-hidden="true" />
                  Delete on ImgBB
                </a>
              )}
              {onRemove && (
                <button
                  type="button"
                  onClick={onRemove}
                  className="inline-flex items-center gap-1 rounded text-red-400 hover:text-red-300 transition-colors cursor-pointer ml-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <Trash2 size={13} aria-hidden="true" />
                  Remove
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          disabled={isUploading}
          className={`surface flex w-full flex-col items-center justify-center gap-2 rounded-2xl border-dashed px-5 text-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold disabled:cursor-wait ${
            compact ? "py-5" : "py-8"
          } ${
            isDragging
              ? "border-gold/80 bg-red-950/30"
              : "border-gold/35 hover:border-gold/65"
          }`}
        >
          {isUploading ? (
            <>
              <Loader2 size={24} className="animate-spin text-gold" aria-hidden="true" />
              <span className={`${notoSerif.className} text-sm text-ivory/85`}>
                Uploading {uploadingName ?? "image"}…
              </span>
            </>
          ) : (
            <>
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/35 bg-gold/10 text-gold">
                <Upload size={18} aria-hidden="true" />
              </div>
              <span className={`${notoSerif.className} text-sm text-ivory/90`}>
                Drop an image here or <span className="text-gold underline decoration-gold/40 underline-offset-4">browse</span>
              </span>
              <span className="text-xs text-ivory/50">{helperText}</span>
            </>
          )}
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif"
        className="sr-only"
        onChange={(e) => handleFiles(e.target.files)}
      />

      {error && (
        <p
          role="alert"
          className="rounded-xl border border-red-500/40 bg-red-950/50 px-3 py-2 text-xs text-red-200"
        >
          {error}
        </p>
      )}
    </div>
  );
};

export default ImageUploader;
