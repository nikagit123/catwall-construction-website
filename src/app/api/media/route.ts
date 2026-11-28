import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || "";
    const type = searchParams.get("type") || "all";
    const sort = searchParams.get("sort") || "newest";

    let mimeFilter = {};
    if (type === "images") {
      mimeFilter = { mimeType: { startsWith: "image/" } };
    } else if (type === "documents") {
      mimeFilter = { mimeType: "application/pdf" };
    } else if (type === "cad") {
      mimeFilter = {
        OR: [
          { mimeType: "application/acad" },
          { mimeType: "application/x-dwg" },
          { mimeType: "image/vnd.dwg" },
          { fileName: { endsWith: ".dwg" } },
        ],
      };
    }

    let orderBy: any = { createdAt: "desc" };
    if (sort === "oldest") orderBy = { createdAt: "asc" };
    else if (sort === "filename") orderBy = { fileName: "asc" };

    const media = await db.media.findMany({
      where: {
        AND: [
          search
            ? {
                OR: [
                  { fileName: { contains: search } },
                  { altText: { contains: search } },
                ],
              }
            : {},
          mimeFilter,
        ],
      },
      orderBy,
    });

    return NextResponse.json({ media });
  } catch (error) {
    console.error("Fetch media error:", error);
    return NextResponse.json({ error: "Failed to fetch media" }, { status: 500 });
  }
}
