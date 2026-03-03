import uploadModel from "@/lib/models/upload.model";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const uploads = await uploadModel.find({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(uploads);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch uploads" },
      { status: 500 },
    );
  }
}
