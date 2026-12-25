import { z } from "zod";

export const NEWS_CATEGORIES = [
  "Dev Update",
  "Game Update",
  "Announcement",
  "Patch Notes",
  "Community",
] as const;

export const newsImageSchema = z.object({
  url: z.string().url().refine((v) => v.startsWith("https://"), {
    message: "Image URL must use HTTPS.",
  }),
  displayUrl: z.string().url().optional(),
  thumbUrl: z.string().url().optional(),
  deleteUrl: z.string().url().optional(),
  alt: z.string().max(240).default(""),
});

export const newsPayloadSchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters.").max(160),
  slug: z
    .string()
    .trim()
    .max(180)
    .optional()
    .transform((v) => (v && v.length > 0 ? toSlug(v) : undefined)),
  category: z.string().trim().min(2).max(40).default("Dev Update"),
  excerpt: z.string().trim().max(400).default(""),
  contentHtml: z.string().min(1, "Article content is required.").max(250_000),
  contentJson: z.record(z.string(), z.unknown()).optional(),
  coverImage: newsImageSchema.nullable().optional(),
  gallery: z.array(newsImageSchema).max(20).default([]),
  published: z.boolean().default(false),
});

export const bulkNewsSchema = z.object({
  ids: z.array(z.string().min(1)).min(1, "Select at least one post."),
  action: z.enum(["publish", "unpublish", "delete"]),
});

export function toSlug(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

export function formatNewsDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export type NewsImageDTO = z.infer<typeof newsImageSchema>;

export interface NewsArticleDTO {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  contentHtml: string;
  contentJson?: Record<string, unknown>;
  coverImage?: NewsImageDTO | null;
  gallery: NewsImageDTO[];
  published: boolean;
  publishedAt?: string | null;
  authorName: string;
  authorAvatar?: string | null;
  createdAt: string;
  updatedAt: string;
}
