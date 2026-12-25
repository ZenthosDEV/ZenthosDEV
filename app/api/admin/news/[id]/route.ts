import mongoose from "mongoose";
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { requireWebmaster } from "@/app/lib/auth-guard";
import { connectDB } from "@/app/lib/db";
import { ensureUniqueSlug, serializeArticle } from "@/app/lib/news-queries";
import { newsPayloadSchema, toSlug } from "@/app/lib/news-validation";
import { sanitizeArticleHtml } from "@/app/lib/sanitize";
import { NewsArticle, type NewsArticleDoc } from "@/app/models/NewsArticle";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireWebmaster();
  if (guard.error) return guard.error;

  const { id } = await context.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid post ID." }, { status: 400 });
  }

  try {
    await connectDB();
    const doc = await NewsArticle.findById(id).lean<NewsArticleDoc | null>();
    if (!doc) {
      return NextResponse.json({ error: "Post not found." }, { status: 404 });
    }
    return NextResponse.json({ article: serializeArticle(doc) });
  } catch (error) {
    console.error("[admin/news/[id]] GET error:", error);
    return NextResponse.json({ error: "Failed to fetch post." }, { status: 500 });
  }
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireWebmaster();
  if (guard.error) return guard.error;

  const { id } = await context.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid post ID." }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = newsPayloadSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid update payload." },
      { status: 400 }
    );
  }

  try {
    await connectDB();
    const existing = await NewsArticle.findById(id);
    if (!existing) {
      return NextResponse.json({ error: "Post not found." }, { status: 404 });
    }

    const oldSlug = existing.slug;

    if (parsed.data.title !== undefined) existing.title = parsed.data.title;
    if (parsed.data.category !== undefined) existing.category = parsed.data.category;
    if (parsed.data.excerpt !== undefined) existing.excerpt = parsed.data.excerpt;

    if (parsed.data.slug !== undefined) {
      const candidate = parsed.data.slug || toSlug(existing.title);
      existing.slug = await ensureUniqueSlug(candidate, id);
    }

    if (parsed.data.contentHtml !== undefined) {
      existing.contentHtml = sanitizeArticleHtml(parsed.data.contentHtml);
    }
    if (parsed.data.contentJson !== undefined) {
      existing.contentJson = parsed.data.contentJson;
    }
    if (parsed.data.coverImage !== undefined) {
      existing.coverImage = parsed.data.coverImage ?? undefined;
    }
    if (parsed.data.gallery !== undefined) {
      existing.set("gallery", parsed.data.gallery);
    }
    if (parsed.data.published !== undefined) {
      const wasPublished = existing.published;
      existing.published = parsed.data.published;
      if (parsed.data.published && !wasPublished) {
        existing.publishedAt = new Date();
      } else if (!parsed.data.published) {
        existing.publishedAt = null;
      }
    }

    await existing.save();

    revalidatePath("/");
    revalidatePath("/news");
    revalidatePath(`/news/${oldSlug}`);
    revalidatePath(`/news/${existing.slug}`);

    return NextResponse.json({
      article: serializeArticle(existing.toObject() as NewsArticleDoc),
    });
  } catch (error) {
    console.error("[admin/news/[id]] PATCH error:", error);
    return NextResponse.json({ error: "Failed to update post." }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireWebmaster();
  if (guard.error) return guard.error;

  const { id } = await context.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid post ID." }, { status: 400 });
  }

  try {
    await connectDB();
    const deleted = await NewsArticle.findByIdAndDelete(id).lean<NewsArticleDoc | null>();
    if (!deleted) {
      return NextResponse.json({ error: "Post not found." }, { status: 404 });
    }

    revalidatePath("/");
    revalidatePath("/news");
    revalidatePath(`/news/${deleted.slug}`);

    return NextResponse.json({ ok: true, id, slug: deleted.slug });
  } catch (error) {
    console.error("[admin/news/[id]] DELETE error:", error);
    return NextResponse.json({ error: "Failed to delete post." }, { status: 500 });
  }
}
