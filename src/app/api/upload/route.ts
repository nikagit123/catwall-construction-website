import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { validateUploadFile } from "@/lib/storage/validate";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const altText = (formData.get("altText") as string) || "";

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const validation = validateUploadFile({
      name: file.name,
      size: file.size,
      type: file.type,
    });

    if (!validation.valid) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Save to public/uploads directory
    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    await mkdir(uploadsDir, { recursive: true });

    const ext = path.extname(file.name) || ".jpg";
    const timestamp = Date.now();
    const safeName = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
    const storedKey = `${timestamp}-${safeName}`;
    const filePath = path.join(uploadsDir, storedKey);

    await writeFile(filePath, buffer);

    const fileUrl = `/uploads/${storedKey}`;

    // Record in database
    const media = await db.media.create({
      data: {
        fileName: file.name,
        storedKey,
        fileUrl,
        mimeType: file.type || "application/octet-stream",
        sizeBytes: file.size,
        altText: altText || file.name.replace(/\.[^/.]+$/, ""),
        uploadedBy: session.user.email || "admin",
      },
    });

    return NextResponse.json({ success: true, media });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Failed to upload file" }, { status: 500 });
  }
}
