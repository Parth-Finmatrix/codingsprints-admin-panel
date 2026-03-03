import { connectMongo } from "@/lib/database/mongodb";
import uploadModel from "@/lib/models/upload.model";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { url } = await req.json();

    if (!url) {
      return NextResponse.json({ error: "URL required" }, { status: 400 });
    }

    await connectMongo();

    const upload = await uploadModel.findOne({ url });

    if (!upload) {
      return NextResponse.json({ error: "Upload not found" }, { status: 404 });
    }

    return NextResponse.json({ id: upload._id });
  } catch {
    return NextResponse.json(
      { error: "Failed to find upload" },
      { status: 500 },
    );
  }
}
