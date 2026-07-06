// POST /api/vision — accepts a floorplan file, returns detected rooms.
// Server Action-style route. Claude API key never leaves this route.

import { NextResponse } from "next/server";
import { detectFloorplan } from "@/lib/claude/vision";

const MAX_SIZE = 10 * 1024 * 1024;      // 10 MB per HANDOFF / design copy
const ALLOWED = new Set([
  "image/jpeg",
  "image/png",
  "application/pdf",
]);

export async function POST(req: Request) {
  try {
    const form = await req.formData();
    const file = form.get("file");
    const hintSizeRaw = form.get("hintSize");
    const hintSize = hintSizeRaw ? Number(hintSizeRaw) : undefined;

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "缺少檔案 — 請於 form 帶入 file 欄位" },
        { status: 400 },
      );
    }
    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { error: "檔案超過 10 MB 上限" },
        { status: 400 },
      );
    }
    const mediaType = file.type;
    if (!ALLOWED.has(mediaType)) {
      return NextResponse.json(
        { error: `不支援的檔案類型：${mediaType}` },
        { status: 400 },
      );
    }

    const buf = Buffer.from(await file.arrayBuffer());
    const imageBase64 = buf.toString("base64");

    const detection = await detectFloorplan({
      imageBase64,
      mediaType: mediaType as "image/jpeg" | "image/png" | "application/pdf",
      hintSize,
    });

    return NextResponse.json({ detection });
  } catch (err) {
    console.error("[api/vision]", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "unknown" },
      { status: 500 },
    );
  }
}
