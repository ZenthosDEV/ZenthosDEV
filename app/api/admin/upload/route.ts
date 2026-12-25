import { NextRequest, NextResponse } from "next/server";
import { requireWebmaster } from "@/app/lib/auth-guard";

const ALLOWED_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
]);
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

interface ImgBBResponse {
  success?: boolean;
  data?: {
    url?: string;
    display_url?: string;
    delete_url?: string;
    thumb?: { url?: string };
  };
  error?: {
    message?: string;
  };
}

export async function POST(request: NextRequest) {
  const guard = await requireWebmaster();
  if (guard.error) return guard.error;

  const apiKey = process.env.IMGBB_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "IMGBB_API_KEY is not configured on the server." },
      { status: 500 }
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid form data." }, { status: 400 });
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No image file provided." }, { status: 400 });
  }

  if (!ALLOWED_TYPES.has(file.type)) {
    return NextResponse.json(
      { error: "Unsupported format. Upload PNG, JPG, WebP, or GIF." },
      { status: 400 }
    );
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return NextResponse.json(
      { error: "File exceeds the 10 MB limit." },
      { status: 400 }
    );
  }

  const upstream = new FormData();
  upstream.append("image", file, file.name);
  upstream.append("name", file.name.replace(/\.[^/.]+$/, ""));

  try {
    const res = await fetch(
      `https://api.imgbb.com/1/upload?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        body: upstream,
      }
    );

    const payload = (await res.json()) as ImgBBResponse;

    if (!res.ok || !payload.success || !payload.data?.url) {
      return NextResponse.json(
        { error: payload.error?.message ?? "ImgBB rejected the image upload." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      url: payload.data.url,
      // ImgBB's display_url is a downscaled (~640px) copy, so use the full-size file.
      displayUrl: payload.data.url,
      thumbUrl: payload.data.thumb?.url ?? payload.data.url,
      deleteUrl: payload.data.delete_url,
    });
  } catch (error) {
    console.error("[upload] ImgBB upload error:", error);
    return NextResponse.json(
      { error: "Failed to reach ImgBB. Please try again." },
      { status: 502 }
    );
  }
}
