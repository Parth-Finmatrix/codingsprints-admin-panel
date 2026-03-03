import mongoose, { Schema } from "mongoose";

export interface UploadDocument {
  name: string;
  url: string;
  fileKey: string;
  fileType: string;
  fileSize: number;
  createdAt: Date;
}

const UploadSchema = new Schema<UploadDocument>(
  {
    name: {
      type: String,
      required: [true, "File name is required"],
      trim: true,
    },
    url: {
      type: String,
      required: [true, "File URL is required"],
    },
    fileKey: {
      type: String,
      required: [true, "File key is required"],
      unique: true,
      index: true,
    },
    fileType: {
      type: String,
      required: [true, "File type is required"],
    },
    fileSize: {
      type: Number,
      required: [true, "File size is required"],
      min: [1, "File size must be greater than 0"],
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.models.Upload ||
  mongoose.model<UploadDocument>("Upload", UploadSchema);
