import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { unlink } from "fs/promises";
import path from "path";

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = params;

    const media = await db.media.findUnique({
      where: { id },
    });

    if (!media) {
      return NextResponse.json({ error: "Media asset not found" }, { status: 404 });
    }

    // Attempt to delete physical file from public/uploads if local
    try {
      const filePath = path.join(process.cwd(), "public", "uploads", media.storedKey);
      await unlink(filePath);
    } catch (fsErr) {
      // If file already deleted or external, proceed with DB deletion
      console.warn(`File on disk could not be removed: ${media.storedKey}`, fsErr);
    }

    await db.media.delete({
      where: { id },
    });

    return NextResponse.json({ success: true, id });
  } catch (error) {
    console.error("Delete media error:", error);
    return NextResponse.json({ error: "Failed to delete media asset" }, { status: 500 });
  }
}
