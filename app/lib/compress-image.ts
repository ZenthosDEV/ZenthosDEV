const TARGET_BYTES = 300 * 1024;
const QUALITY_STEPS = [0.9, 0.85, 0.8, 0.75, 0.7, 0.65, 0.6];

function encode(canvas: HTMLCanvasElement, type: string, quality: number) {
  return new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, quality));
}

/**
 * Shrinks an image's file size while keeping its original pixel dimensions.
 * Returns the original file if it is already small, is a GIF (canvas would
 * drop the animation), or cannot be made any smaller.
 */
export async function compressImage(file: File): Promise<File> {
  if (file.type === "image/gif" || file.size <= TARGET_BYTES) return file;

  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    const canvas = document.createElement("canvas");
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const context = canvas.getContext("2d");
    if (!context) return file;
    context.drawImage(bitmap, 0, 0);
    bitmap.close();

    let type = "image/webp";
    let best: Blob | null = null;

    for (const quality of QUALITY_STEPS) {
      let blob = await encode(canvas, type, quality);

      // Browsers without WebP encoding silently return a PNG instead.
      if (blob && blob.type !== type) {
        // JPEG has no transparency, so leave PNG/WebP sources untouched.
        if (file.type !== "image/jpeg") return file;
        type = "image/jpeg";
        blob = await encode(canvas, type, quality);
      }

      if (!blob) return file;
      best = blob;
      if (blob.size <= TARGET_BYTES) break;
    }

    if (!best || best.size >= file.size) return file;

    const extension = type === "image/webp" ? "webp" : "jpg";
    const baseName = file.name.replace(/\.[^/.]+$/, "");
    return new File([best], `${baseName}.${extension}`, { type });
  } catch {
    return file;
  }
}
