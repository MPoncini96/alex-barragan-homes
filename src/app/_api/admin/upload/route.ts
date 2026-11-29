import { NextResponse } from "next/server";
import { getRole } from "@/lib/session";
import { savePhoto, usingBlob } from "@/lib/storage";

const MAX_BYTES = 4 * 1024 * 1024; // Vercel functions accept ~4.5 MB; the portal compresses before uploading.
const TYPES = ["image/jpeg", "image/png", "image/webp"];

export async function POST(req: Request) {
  if (!(await getRole())) return NextResponse.json({ error: "Please sign in again." }, { status: 401 });
  if (!usingBlob() && process.env.VERCEL)
    return NextResponse.json({ error: "Photo storage isn't connected. Create a Blob store in Vercel and redeploy." }, { status: 500 });

  const form = await req.formData();
  const file = form.get("file");
  const slot = String(form.get("slot") ?? "photo");
  if (!(file instanceof File)) return NextResponse.json({ error: "No file received." }, { status: 400 });
  if (!TYPES.includes(file.type)) return NextResponse.json({ error: "Use a JPG, PNG or WebP image." }, { status: 400 });
  if (file.size > MAX_BYTES) return NextResponse.json({ error: "That photo is too large (max 4 MB after compression)." }, { status: 400 });

  try {
    const url = await savePhoto(file, slot);
    return NextResponse.json({ url });
  } catch (err) {
    console.error("[upload] failed", err);
    return NextResponse.json({ error: "Upload failed. Try again." }, { status: 500 });
  }
}
