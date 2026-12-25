import { NextRequest, NextResponse } from "next/server";
import { getWebmasterSession } from "@/app/lib/auth-guard";
import { getArticleBySlug } from "@/app/lib/news-queries";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const session = await getWebmasterSession();
  const article = await getArticleBySlug(slug, Boolean(session));

  if (!article) {
    return NextResponse.json({ error: "Article not found." }, { status: 404 });
  }

  return NextResponse.json({ article });
}
