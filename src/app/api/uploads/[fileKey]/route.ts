import { connectMongo } from "@/lib/database/mongodb";
import uploadModel from "@/lib/models/upload.model";
import { NextResponse } from "next/server";
import { UTApi } from "uploadthing/server";

const utapi = new UTApi();

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ fileKey: string }> },
) {
  try {
    await connectMongo();

    const { fileKey } = await params;

    const upload = await uploadModel.findOne({ fileKey });

    if (!upload) {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }

    // 1️⃣ delete from UploadThing
    await utapi.deleteFiles(upload.fileKey);

    // 2️⃣ delete from MongoDB
    await uploadModel.findOneAndDelete({ fileKey });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to delete file" },
      { status: 500 },
    );
  }
}
