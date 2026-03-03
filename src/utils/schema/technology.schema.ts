// lib/validations/technology.schema.ts
import { z } from "zod";

export const TechnologyFormSchema = z.object({
  title: z
    .string()
    .nonempty("Title is required")
    .min(3, "Title must be at least 3 characters")
    .max(50, "Title must be less than 50 characters"),

  description: z
    .string()
    .nonempty("Subtitle is required")
    .min(3, "Subtitle must be at least 3 characters")
    .max(100, "Subtitle must be less than 100 characters"),

  slug: z.string().nonempty("Slug is required"),

  type: z.enum(["tutorial", "course"]).refine((val) => val !== undefined, {
    message: "Please select type",
  }),
  category: z.string().nonempty("category is required"),
  content: z.string().refine(
    (value) => {
      const stripped = value
        .replace(/<(.|\n)*?>/g, "")
        .replace(/&nbsp;/g, "")
        .trim();
      return stripped.length > 0;
    },
    { message: "Content is required" },
  ),

  imageUrl: z
    .object({
      url: z.string(),
      fileKey: z.string(),
      uploadId: z.string(),
    })
    .optional(),
});

export type TechnologyFormValues = z.infer<typeof TechnologyFormSchema>;
