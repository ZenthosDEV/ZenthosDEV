import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { requireWebmaster } from "@/app/lib/auth-guard";
import { connectDB } from "@/app/lib/db";
import { ensureUniqueSlug, getAllArticles, serializeArticle } from "@/app/lib/news-queries";
import { newsPayloadSchema, toSlug } from "@/app/lib/news-validation";
import { sanitizeArticleHtml } from "@/app/lib/sanitize";
import { NewsArticle, type NewsArticleDoc } from "@/app/models/NewsArticle";

export async function GET() {
  const guard = await requireWebmaster();
  if (guard.error) return guard.error;

  try {
    const articles = await getAllArticles();
    return NextResponse.json({ articles });
  } catch (error) {
    console.error("[admin/news] GET error:", error);
    return NextResponse.json({ error: "Failed to load news posts." }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const guard = await requireWebmaster();
  if (guard.error) return guard.error;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = newsPayloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid article data." },
      { status: 400 }
    );
  }

  try {
    await connectDB();

    const baseSlug = parsed.data.slug ?? toSlug(parsed.data.title);
    const slug = await ensureUniqueSlug(baseSlug);
    const cleanHtml = sanitizeArticleHtml(parsed.data.contentHtml);

    const created = await NewsArticle.create({
      slug,
      title: parsed.data.title,
      category: parsed.data.category,
      excerpt: parsed.data.excerpt,
      contentHtml: cleanHtml,
      contentJson: parsed.data.contentJson,
      coverImage: parsed.data.coverImage ?? undefined,
      gallery: parsed.data.gallery,
      published: parsed.data.published,
      publishedAt: parsed.data.published ? new Date() : null,
      authorDiscordId: guard.session.user.discordId ?? "unknown",
      authorName: guard.session.user.name ?? "Webmaster",
      authorAvatar: guard.session.user.image ?? undefined,
    });

    revalidatePath("/");
    revalidatePath("/news");
    revalidatePath(`/news/${slug}`);

    return NextResponse.json(
      { article: serializeArticle(created.toObject() as NewsArticleDoc) },
      { status: 201 }
    );
  } catch (error) {
    console.error("[admin/news] POST error:", error);
    return NextResponse.json({ error: "Failed to create post." }, { status: 500 });
  }
}
