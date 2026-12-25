"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ExternalLink, Loader2, Save, Send, Trash2 } from "lucide-react";
import ImageUploader from "@/app/components/ImageUploader";
import RichTextEditor from "@/app/components/RichTextEditor";
import { notoSerif } from "@/app/fonts/fonts";
import {
  NEWS_CATEGORIES,
  toSlug,
  type NewsArticleDTO,
  type NewsImageDTO,
} from "@/app/lib/news-validation";

interface NewsEditorFormProps {
  mode: "create" | "edit";
  initialArticle?: NewsArticleDTO;
}

const NewsEditorForm = ({ mode, initialArticle }: NewsEditorFormProps) => {
  const router = useRouter();
  const [title, setTitle] = useState(initialArticle?.title ?? "");
  const [slug, setSlug] = useState(initialArticle?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(mode === "edit");
  const [category, setCategory] = useState(initialArticle?.category ?? NEWS_CATEGORIES[0]);
  const [excerpt, setExcerpt] = useState(initialArticle?.excerpt ?? "");
  const [contentHtml, setContentHtml] = useState(initialArticle?.contentHtml ?? "");
  const [contentJson, setContentJson] = useState<Record<string, unknown> | undefined>(
    initialArticle?.contentJson
  );
  const [coverImage, setCoverImage] = useState<NewsImageDTO | null>(
    initialArticle?.coverImage ?? null
  );
  const [gallery, setGallery] = useState<NewsImageDTO[]>(initialArticle?.gallery ?? []);
  const [submittingAs, setSubmittingAs] = useState<"draft" | "publish" | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleTitleChange = (value: string) => {
    setTitle(value);
    if (!slugTouched) {
      setSlug(toSlug(value));
    }
  };

  const handleSubmit = async (publish: boolean) => {
    setError(null);
    if (title.trim().length < 3) {
      setError("Please enter a title with at least 3 characters.");
      return;
    }
    if (!contentHtml || contentHtml.replace(/<[^>]*>/g, "").trim().length === 0) {
      setError("Please write some article content before saving.");
      return;
    }

    setSubmittingAs(publish ? "publish" : "draft");

    try {
      const endpoint =
        mode === "edit" && initialArticle
          ? `/api/admin/news/${initialArticle.id}`
          : "/api/admin/news";
      const method = mode === "edit" ? "PATCH" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          slug: slug.trim() || undefined,
          category,
          excerpt: excerpt.trim(),
          contentHtml,
          contentJson,
          coverImage,
          gallery,
          published: publish,
        }),
      });

      const data = (await res.json()) as { article?: NewsArticleDTO; error?: string };
      if (!res.ok || !data.article) {
        throw new Error(data.error ?? "Could not save the post.");
      }

      router.push(publish ? `/news/${data.article.slug}` : "/news/manage");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save post.");
    } finally {
      setSubmittingAs(null);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 sm:px-6 py-8 sm:py-12 pb-28">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <span className="h-6 w-1 rounded-full bg-red-600" aria-hidden="true" />
          <h1 className={`${notoSerif.className} text-2xl sm:text-3xl font-medium uppercase tracking-wide text-ivory`}>
            {mode === "edit" ? "Edit News Post" : "Create News Post"}
          </h1>
        </div>
        <Link
          href="/news/manage"
          className="inline-flex items-center gap-1.5 rounded-full border border-ivory/15 bg-white/5 px-4 py-2 text-xs sm:text-sm text-ivory/80 transition hover:border-gold/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Back to Manage</span>
        </Link>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-2xl border border-red-500/40 bg-red-950/50 px-4 py-3 text-sm text-red-200"
        >
          {error}
        </div>
      )}

      <div className="surface rounded-3xl p-5 sm:p-7 flex flex-col gap-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1.5 sm:col-span-2">
            <span className={`${notoSerif.className} text-sm text-ivory/85`}>Title</span>
            <input
              type="text"
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="e.g. Darkvale Combat System Devlog"
              className="w-full rounded-xl border border-ivory/15 bg-black/40 px-4 py-2.5 text-sm sm:text-base text-ivory placeholder:text-ivory/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className={`${notoSerif.className} text-sm text-ivory/85`}>URL Slug</span>
            <input
              type="text"
              value={slug}
              onChange={(e) => {
                setSlugTouched(true);
                setSlug(e.target.value);
              }}
              placeholder="auto-generated-from-title"
              className="w-full rounded-xl border border-ivory/15 bg-black/40 px-4 py-2.5 text-sm text-ivory/90 placeholder:text-ivory/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className={`${notoSerif.className} text-sm text-ivory/85`}>Category</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-ivory/15 bg-[#120b0e] px-4 py-2.5 text-sm text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {NEWS_CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5 sm:col-span-2">
            <span className={`${notoSerif.className} text-sm text-ivory/85`}>
              Short Excerpt <span className="text-ivory/45">(optional)</span>
            </span>
            <textarea
              rows={2}
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Brief summary shown on news cards and search previews..."
              className="w-full rounded-xl border border-ivory/15 bg-black/40 px-4 py-2.5 text-sm text-ivory placeholder:text-ivory/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold resize-y"
            />
          </label>
        </div>

        <ImageUploader
          label="Cover Image"
          existingImage={coverImage}
          onUploaded={(img) => setCoverImage(img)}
          onRemove={() => setCoverImage(null)}
          onAltChange={(alt) =>
            setCoverImage((prev) => (prev ? { ...prev, alt } : prev))
          }
        />

        <div className="flex flex-col gap-1.5">
          <span className={`${notoSerif.className} text-sm text-ivory/85`}>
            Article Body
          </span>
          <RichTextEditor
            initialHtml={contentHtml}
            onChange={(html, json) => {
              setContentHtml(html);
              setContentJson(json);
            }}
            onImageUploaded={(img) =>
              setGallery((prev) =>
                prev.some((existing) => existing.url === img.url) ? prev : [...prev, img]
              )
            }
          />
        </div>

        <div className="flex flex-col gap-3">
          <ImageUploader
            label="Additional Gallery Images (optional)"
            helperText="Attach extra screenshots shown in the article gallery below the body."
            compact
            onUploaded={(img) => setGallery((prev) => [...prev, img])}
          />
          {gallery.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {gallery.map((img, idx) => (
                <div
                  key={`${img.url}-${idx}`}
                  className="flex items-center gap-3 rounded-xl border border-ivory/10 bg-black/35 p-2.5"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.thumbUrl ?? img.url}
                    alt={img.alt || `Gallery image ${idx + 1}`}
                    className="h-14 w-20 rounded-lg border border-gold/25 object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col gap-1">
                    <span className="truncate text-xs text-ivory/80">
                      {img.alt || `Image ${idx + 1}`}
                    </span>
                    <div className="flex items-center gap-3 text-[11px]">
                      {img.deleteUrl && (
                        <a
                          href={img.deleteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded text-ivory/55 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                        >
                          <ExternalLink size={11} aria-hidden="true" />
                          ImgBB
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          setGallery((prev) => prev.filter((_, i) => i !== idx))
                        }
                        className="inline-flex items-center gap-1 rounded text-red-400 hover:text-red-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                      >
                        <Trash2 size={11} aria-hidden="true" />
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="surface sticky bottom-24 lg:bottom-6 z-20 flex flex-wrap items-center justify-end gap-3 rounded-full px-4 py-2.5 shadow-2xl shadow-black/80">
        <button
          type="button"
          onClick={() => void handleSubmit(false)}
          disabled={submittingAs !== null}
          className={`${notoSerif.className} inline-flex items-center gap-2 rounded-full border border-ivory/15 bg-white/5 px-5 py-2 text-xs sm:text-sm text-ivory/85 transition hover:border-gold/40 hover:text-white cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold`}
        >
          {submittingAs === "draft" ? (
            <Loader2 size={15} className="animate-spin text-gold" aria-hidden="true" />
          ) : (
            <Save size={15} aria-hidden="true" />
          )}
          <span>Save Draft</span>
        </button>

        <button
          type="button"
          onClick={() => void handleSubmit(true)}
          disabled={submittingAs !== null}
          className={`${notoSerif.className} btn-premium inline-flex items-center gap-2 rounded-full px-6 py-2 text-xs sm:text-sm font-medium text-white transition active:scale-95 cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold`}
        >
          {submittingAs === "publish" ? (
            <Loader2 size={15} className="animate-spin" aria-hidden="true" />
          ) : (
            <Send size={15} aria-hidden="true" />
          )}
          <span>{mode === "edit" && initialArticle?.published ? "Update & Publish" : "Publish"}</span>
        </button>
      </div>
    </div>
  );
};

export default NewsEditorForm;
