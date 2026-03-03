import { connectMongo } from "@/lib/database/mongodb";
import uploadModel from "@/lib/models/upload.model";
import { createUploadthing, type FileRouter } from "uploadthing/next";

const f = createUploadthing();

export const ourFileRouter = {
  imageUploader: f({
    image: { maxFileSize: "4MB" },
  }).onUploadComplete(async ({ file }) => {
    await connectMongo();

    const upload = await uploadModel.create({
      name: file.name,
      url: file.ufsUrl,
      fileKey: file.key,
      fileType: file.type,
      fileSize: file.size,
    });

    return {
      url: upload.url,
      fileKey: upload.fileKey,
      uploadId: upload._id.toString(), // ✅ IMPORTANT
    };
  }),

  videoUploader: f({
    video: { maxFileSize: "64MB" },
  }).onUploadComplete(async ({ file }) => {
    await connectMongo();

    const upload = await uploadModel.create({
      name: file.name,
      url: file.ufsUrl,
      fileKey: file.key,
      fileType: file.type,
      fileSize: file.size,
    });

    return {
      url: upload.url,
      fileKey: upload.fileKey,
      uploadId: upload._id.toString(), // ✅ IMPORTANT
    };
  }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
