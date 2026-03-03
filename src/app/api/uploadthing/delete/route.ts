import { NextResponse } from "next/server";
import { UTApi } from "uploadthing/server";

const utapi = new UTApi();

export async function POST(req: Request) {
  try {
    const { fileKey } = await req.json();

    if (!fileKey) {
      return NextResponse.json({ error: "Missing fileKey" }, { status: 400 });
    }

    const keys = Array.isArray(fileKey) ? fileKey : [fileKey];

    await utapi.deleteFiles(keys);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("UploadThing delete error:", err);
    return NextResponse.json(
      { error: "Failed to delete file" },
      { status: 500 },
    );
  }
}
