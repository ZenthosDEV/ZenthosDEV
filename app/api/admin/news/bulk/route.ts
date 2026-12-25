import mongoose from "mongoose";
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { requireWebmaster } from "@/app/lib/auth-guard";
import { connectDB } from "@/app/lib/db";
import { bulkNewsSchema } from "@/app/lib/news-validation";
import { NewsArticle } from "@/app/models/NewsArticle";

export async function POST(request: NextRequest) {
  const guard = await requireWebmaster();
  if (guard.error) return guard.error;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = bulkNewsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid bulk request." },
      { status: 400 }
    );
  }

  const validIds = parsed.data.ids
    .filter((id) => mongoose.Types.ObjectId.isValid(id))
    .map((id) => new mongoose.Types.ObjectId(id));

  if (validIds.length === 0) {
    return NextResponse.json({ error: "No valid post IDs provided." }, { status: 400 });
  }

  try {
    await connectDB();

    const affected = await NewsArticle.find({ _id: { $in: validIds } })
      .select("slug")
      .lean<{ slug: string }[]>();

    let modifiedCount = 0;

    if (parsed.data.action === "delete") {
      const res = await NewsArticle.deleteMany({ _id: { $in: validIds } });
      modifiedCount = res.deletedCount ?? 0;
    } else if (parsed.data.action === "publish") {
      const res = await NewsArticle.updateMany(
        { _id: { $in: validIds } },
        { $set: { published: true, publishedAt: new Date() } }
      );
      modifiedCount = res.modifiedCount ?? 0;
    } else if (parsed.data.action === "unpublish") {
      const res = await NewsArticle.updateMany(
        { _id: { $in: validIds } },
        { $set: { published: false, publishedAt: null } }
      );
      modifiedCount = res.modifiedCount ?? 0;
    }

    revalidatePath("/");
    revalidatePath("/news");
    for (const item of affected) {
      revalidatePath(`/news/${item.slug}`);
    }

    return NextResponse.json({ ok: true, action: parsed.data.action, count: modifiedCount });
  } catch (error) {
    console.error("[admin/news/bulk] POST error:", error);
    return NextResponse.json({ error: "Bulk action failed." }, { status: 500 });
  }
}
