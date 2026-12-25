import mongoose from "mongoose";
import { connectDB } from "@/app/lib/db";
import type { NewsArticleDTO } from "@/app/lib/news-validation";
import { NewsArticle, type NewsArticleDoc } from "@/app/models/NewsArticle";

export function serializeArticle(doc: NewsArticleDoc): NewsArticleDTO {
  return {
    id: doc._id.toString(),
    slug: doc.slug,
    title: doc.title,
    category: doc.category,
    excerpt: doc.excerpt ?? "",
    contentHtml: doc.contentHtml,
    contentJson:
      doc.contentJson && typeof doc.contentJson === "object"
        ? (doc.contentJson as Record<string, unknown>)
        : undefined,
    coverImage: doc.coverImage
      ? {
          url: doc.coverImage.url,
          displayUrl: doc.coverImage.displayUrl ?? undefined,
          thumbUrl: doc.coverImage.thumbUrl ?? undefined,
          deleteUrl: doc.coverImage.deleteUrl ?? undefined,
          alt: doc.coverImage.alt ?? "",
        }
      : null,
    gallery: (doc.gallery ?? []).map((img) => ({
      url: img.url,
      displayUrl: img.displayUrl ?? undefined,
      thumbUrl: img.thumbUrl ?? undefined,
      deleteUrl: img.deleteUrl ?? undefined,
      alt: img.alt ?? "",
    })),
    published: Boolean(doc.published),
    publishedAt: doc.publishedAt ? new Date(doc.publishedAt).toISOString() : null,
    authorName: doc.authorName,
    authorAvatar: doc.authorAvatar ?? null,
    createdAt: doc.createdAt
      ? new Date(doc.createdAt).toISOString()
      : new Date().toISOString(),
    updatedAt: doc.updatedAt
      ? new Date(doc.updatedAt).toISOString()
      : new Date().toISOString(),
  };
}

export async function getPublishedArticles(options?: {
  limit?: number;
}): Promise<NewsArticleDTO[]> {
  if (!process.env.MONGODB_URI) {
    return [];
  }
  try {
    await connectDB();
    let query = NewsArticle.find({ published: true }).sort({
      publishedAt: -1,
      createdAt: -1,
    });
    if (options?.limit && options.limit > 0) {
      query = query.limit(options.limit);
    }
    const docs = await query.lean<NewsArticleDoc[]>();
    return docs.map(serializeArticle);
  } catch (error) {
    console.error("[news-queries] Failed to fetch published articles:", error);
    return [];
  }
}

export async function getAllArticles(): Promise<NewsArticleDTO[]> {
  if (!process.env.MONGODB_URI) {
    return [];
  }
  await connectDB();
  const docs = await NewsArticle.find({})
    .sort({ updatedAt: -1, createdAt: -1 })
    .lean<NewsArticleDoc[]>();
  return docs.map(serializeArticle);
}

export async function getArticleBySlug(
  slug: string,
  includeDraft = false
): Promise<NewsArticleDTO | null> {
  if (!process.env.MONGODB_URI) {
    return null;
  }
  await connectDB();
  const filter = includeDraft ? { slug } : { slug, published: true };
  const doc = await NewsArticle.findOne(filter).lean<NewsArticleDoc | null>();
  return doc ? serializeArticle(doc) : null;
}

export async function getArticleById(id: string): Promise<NewsArticleDTO | null> {
  if (!process.env.MONGODB_URI || !mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }
  await connectDB();
  const doc = await NewsArticle.findById(id).lean<NewsArticleDoc | null>();
  return doc ? serializeArticle(doc) : null;
}

export async function ensureUniqueSlug(
  baseSlug: string,
  excludeId?: string
): Promise<string> {
  const clean = baseSlug || `post-${Date.now()}`;
  let candidate = clean;
  let counter = 2;

  while (true) {
    const query: Record<string, unknown> = { slug: candidate };
    if (excludeId && mongoose.Types.ObjectId.isValid(excludeId)) {
      query._id = { $ne: new mongoose.Types.ObjectId(excludeId) };
    }
    const exists = await NewsArticle.exists(query);
    if (!exists) return candidate;
    candidate = `${clean}-${counter}`;
    counter += 1;
  }
}
