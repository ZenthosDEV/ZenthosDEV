import { NextRequest, NextResponse } from "next/server";
import { getPublishedArticles } from "@/app/lib/news-queries";

export async function GET(request: NextRequest) {
  const limitParam = request.nextUrl.searchParams.get("limit");
  const limit = limitParam ? Number.parseInt(limitParam, 10) : undefined;
  const articles = await getPublishedArticles({
    limit: Number.isFinite(limit) && (limit ?? 0) > 0 ? limit : undefined,
  });
  return NextResponse.json({ articles });
}
