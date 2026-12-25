"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckSquare,
  ExternalLink,
  Eye,
  EyeOff,
  Loader2,
  Pencil,
  Plus,
  Search,
  Square,
  Trash2,
  X,
} from "lucide-react";
import { notoSerif } from "@/app/fonts/fonts";
import { formatNewsDate, type NewsArticleDTO } from "@/app/lib/news-validation";

interface NewsManagerClientProps {
  initialArticles: NewsArticleDTO[];
}

type StatusFilter = "all" | "published" | "draft";

const NewsManagerClient = ({ initialArticles }: NewsManagerClientProps) => {
  const [articles, setArticles] = useState<NewsArticleDTO[]>(initialArticles);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<StatusFilter>("all");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pendingDeleteIds, setPendingDeleteIds] = useState<string[] | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return articles.filter((item) => {
      if (filter === "published" && !item.published) return false;
      if (filter === "draft" && item.published) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.slug.toLowerCase().includes(q)
      );
    });
  }, [articles, search, filter]);

  const allFilteredSelected =
    filtered.length > 0 && filtered.every((item) => selectedIds.has(item.id));

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (allFilteredSelected) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filtered.map((item) => item.id)));
    }
  };

  const runBulkAction = async (
    ids: string[],
    action: "publish" | "unpublish" | "delete"
  ) => {
    setError(null);
    setIsBusy(true);
    try {
      const res = await fetch("/api/admin/news/bulk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids, action }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        throw new Error(data.error ?? "Bulk action failed.");
      }

      const idSet = new Set(ids);
      if (action === "delete") {
        setArticles((prev) => prev.filter((item) => !idSet.has(item.id)));
      } else {
        const nextPublished = action === "publish";
        setArticles((prev) =>
          prev.map((item) =>
            idSet.has(item.id)
              ? {
                  ...item,
                  published: nextPublished,
                  publishedAt: nextPublished ? new Date().toISOString() : null,
                }
              : item
          )
        );
      }

      setSelectedIds(new Set());
      setPendingDeleteIds(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Action failed.");
    } finally {
      setIsBusy(false);
    }
  };

  const deleteTargets = useMemo(() => {
    if (!pendingDeleteIds) return [];
    const targetSet = new Set(pendingDeleteIds);
    return articles.filter((item) => targetSet.has(item.id));
  }, [pendingDeleteIds, articles]);

  const deleteImgbbLinks = useMemo(() => {
    const links: { label: string; url: string }[] = [];
    for (const post of deleteTargets) {
      if (post.coverImage?.deleteUrl) {
        links.push({ label: `${post.title} (Cover)`, url: post.coverImage.deleteUrl });
      }
      for (const [i, img] of post.gallery.entries()) {
        if (img.deleteUrl) {
          links.push({ label: `${post.title} (Image ${i + 1})`, url: img.deleteUrl });
        }
      }
    }
    return links;
  }, [deleteTargets]);

  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-5xl flex-col gap-6 px-4 sm:px-6 py-8 sm:py-12 pb-28">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-3">
        <div className="flex items-center gap-3">
          <span className="h-6 w-1 rounded-full bg-red-600" aria-hidden="true" />
          <h1 className={`${notoSerif.className} text-2xl sm:text-3xl font-medium uppercase tracking-wide text-ivory`}>
            Manage News
          </h1>
          <span className="text-xs uppercase tracking-widest text-white/50">
            {articles.length} {articles.length === 1 ? "Post" : "Posts"}
          </span>
        </div>

        <Link
          href="/news/create"
          className={`${notoSerif.className} btn-premium inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs sm:text-sm font-medium text-white transition active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold`}
        >
          <Plus size={16} aria-hidden="true" />
          <span>Create Post</span>
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            size={16}
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory/45"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, slug, or category..."
            className="w-full rounded-full border border-ivory/15 bg-black/40 pl-10 pr-4 py-2 text-sm text-ivory placeholder:text-ivory/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          />
        </div>

        <div className="surface inline-flex items-center gap-1 rounded-full p-1 self-start sm:self-auto">
          {(["all", "published", "draft"] as StatusFilter[]).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              className={`${notoSerif.className} rounded-full px-3.5 py-1.5 text-xs capitalize transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                filter === status
                  ? "bg-gradient-to-b from-red-800/70 to-red-950/80 text-white ring-1 ring-gold/45"
                  : "text-ivory/65 hover:bg-white/[0.07] hover:text-white"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-2xl border border-red-500/40 bg-red-950/50 px-4 py-3 text-sm text-red-200"
        >
          {error}
        </div>
      )}

      {filtered.length > 0 && (
        <div className="flex items-center justify-between px-1">
          <button
            type="button"
            onClick={toggleSelectAll}
            className="inline-flex items-center gap-2 rounded-full text-xs text-ivory/70 hover:text-gold transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {allFilteredSelected ? (
              <CheckSquare size={16} className="text-gold" aria-hidden="true" />
            ) : (
              <Square size={16} aria-hidden="true" />
            )}
            <span>{allFilteredSelected ? "Deselect all" : "Select all"}</span>
          </button>
          {selectedIds.size > 0 && (
            <span className="text-xs text-gold">{selectedIds.size} selected</span>
          )}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="surface rounded-3xl p-10 text-center flex flex-col items-center gap-3">
          <p className={`${notoSerif.className} text-base text-ivory/75`}>
            {articles.length === 0
              ? "No news posts yet. Create your first update!"
              : "No posts match your current search or filter."}
          </p>
          {articles.length === 0 && (
            <Link
              href="/news/create"
              className={`${notoSerif.className} btn-premium mt-1 inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-sm text-white`}
            >
              <Plus size={16} aria-hidden="true" />
              <span>Create First Post</span>
            </Link>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map((item) => {
            const isSelected = selectedIds.has(item.id);
            return (
              <div
                key={item.id}
                className={`surface surface-hover rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 ${
                  isSelected ? "border-gold/60 ring-1 ring-gold/40" : ""
                }`}
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => toggleSelect(item.id)}
                  aria-label={`Select ${item.title}`}
                  className="h-4 w-4 accent-[#c9a86a] cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                />

                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.coverImage?.thumbUrl ?? item.coverImage?.url ?? "/static/image_news_01.png"}
                  alt={item.coverImage?.alt || item.title}
                  className="h-16 w-28 rounded-xl border border-gold/25 object-cover shrink-0 shadow-md shadow-black/60"
                />

                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-gold/30 bg-gold/10 px-2.5 py-0.5 text-[11px] text-gold">
                      {item.category}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] ${
                        item.published
                          ? "border-ivory/40 bg-ivory/10 text-ivory"
                          : "border-dashed border-ivory/25 text-ivory/55"
                      }`}
                    >
                      {item.published ? "Published" : "Draft"}
                    </span>
                    <span className="text-[11px] text-ivory/50">
                      {formatNewsDate(item.publishedAt ?? item.updatedAt)}
                    </span>
                  </div>
                  <h2 className={`${notoSerif.className} truncate text-base sm:text-lg font-medium text-ivory`}>
                    {item.title}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <Link
                    href={`/news/${item.slug}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ivory/15 bg-white/5 text-ivory/75 hover:border-gold/40 hover:text-white transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    aria-label={`View ${item.title}`}
                    title="View"
                  >
                    <Eye size={14} aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/news/edit/${item.id}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ivory/15 bg-white/5 text-ivory/75 hover:border-gold/40 hover:text-gold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    aria-label={`Edit ${item.title}`}
                    title="Edit"
                  >
                    <Pencil size={14} aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() =>
                      void runBulkAction([item.id], item.published ? "unpublish" : "publish")
                    }
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ivory/15 bg-white/5 text-ivory/75 hover:border-gold/40 hover:text-white transition cursor-pointer disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    aria-label={item.published ? `Unpublish ${item.title}` : `Publish ${item.title}`}
                    title={item.published ? "Unpublish" : "Publish"}
                  >
                    {item.published ? (
                      <EyeOff size={14} aria-hidden="true" />
                    ) : (
                      <Eye size={14} className="text-gold" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => setPendingDeleteIds([item.id])}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-red-500/30 bg-red-950/35 text-red-400 hover:border-red-400 hover:text-red-200 transition cursor-pointer disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    aria-label={`Delete ${item.title}`}
                    title="Delete"
                  >
                    <Trash2 size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {selectedIds.size > 0 && (
        <aside
          aria-label="Bulk post actions"
          className="fixed bottom-24 sm:bottom-10 left-1/2 -translate-x-1/2 z-[46] max-w-[calc(100vw-2rem)]"
        >
          <div className="surface flex items-center gap-2 rounded-full px-3 py-1.5 shadow-2xl shadow-black/95">
            <span className="pl-1.5 text-xs text-gold whitespace-nowrap">
              {selectedIds.size} selected
            </span>
            <button
              type="button"
              disabled={isBusy}
              onClick={() => void runBulkAction([...selectedIds], "publish")}
              className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1.5 text-xs text-gold hover:border-gold hover:text-ivory transition cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              Publish
            </button>
            <button
              type="button"
              disabled={isBusy}
              onClick={() => void runBulkAction([...selectedIds], "unpublish")}
              className="rounded-full border border-ivory/15 bg-white/5 px-3 py-1.5 text-xs text-ivory/85 hover:border-gold/40 hover:text-white transition cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              Unpublish
            </button>
            <button
              type="button"
              disabled={isBusy}
              onClick={() => setPendingDeleteIds([...selectedIds])}
              className="btn-premium rounded-full px-3.5 py-1.5 text-xs font-medium text-white cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              Delete
            </button>
          </div>
        </aside>
      )}

      {pendingDeleteIds && pendingDeleteIds.length > 0 && (
        <dialog
          open
          aria-label="Confirm deletion"
          className="fixed inset-0 z-50 m-0 flex h-full w-full max-h-none max-w-none items-center justify-center border-0 bg-transparent p-4"
        >
          <button
            type="button"
            tabIndex={-1}
            aria-label="Cancel deletion"
            onClick={() => setPendingDeleteIds(null)}
            className="fixed inset-0 bg-black/85 backdrop-blur-md cursor-default"
          />
          <div className="surface relative z-10 w-full max-w-md rounded-3xl p-6 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-3">
              <h2 className={`${notoSerif.className} text-xl text-ivory`}>
                Delete {pendingDeleteIds.length}{" "}
                {pendingDeleteIds.length === 1 ? "post" : "posts"}?
              </h2>
              <button
                type="button"
                onClick={() => setPendingDeleteIds(null)}
                aria-label="Close"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory/15 bg-black/50 text-ivory/75 hover:border-red-500/50 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>
            <p className="text-sm text-ivory/75 leading-relaxed">
              This removes the selected{" "}
              {pendingDeleteIds.length === 1 ? "article" : "articles"} permanently from MongoDB.
            </p>

            {deleteImgbbLinks.length > 0 && (
              <div className="rounded-xl border border-gold/25 bg-black/35 p-3 flex flex-col gap-1.5">
                <span className="text-[11px] uppercase tracking-widest text-gold">
                  ImgBB manual delete links
                </span>
                <p className="text-xs text-ivory/60">
                  ImgBB does not support automatic deletion. Open these links if you also want to remove the hosted images:
                </p>
                <ul className="flex flex-col gap-1 text-xs mt-1 max-h-28 overflow-y-auto">
                  {deleteImgbbLinks.map((link) => (
                    <li key={link.url}>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-red-300 underline decoration-gold/40 underline-offset-2 hover:text-ivory"
                      >
                        <ExternalLink size={11} aria-hidden="true" />
                        <span className="truncate max-w-[260px]">{link.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setPendingDeleteIds(null)}
                className="rounded-full border border-ivory/15 bg-white/5 px-4 py-2 text-xs sm:text-sm text-ivory/80 hover:border-gold/40 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isBusy}
                onClick={() => void runBulkAction(pendingDeleteIds, "delete")}
                className="btn-premium inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs sm:text-sm font-medium text-white cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                {isBusy && <Loader2 size={14} className="animate-spin" aria-hidden="true" />}
                <span>Confirm Delete</span>
              </button>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
};

export default NewsManagerClient;
