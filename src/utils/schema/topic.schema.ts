import { z } from "zod";

export const TopicFormSchema = z.object({
  tags: z
    .string()
    .min(3, "Title must be at least 3 characters")
    .max(150, "Tags is too long"),
  title: z
    .string()
    .min(3, "Title must be at least 3 characters")
    .max(150, "Title is too long"),

  slug: z
    .string()
    .min(3, "Slug is required")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Invalid slug format"),

  // order: z.number().int().positive().optional(),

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
  // status: z.enum(["DRAFT", "PUBLISHED"]).default("DRAFT"),
  section: z.string().min(1, "Section is required"),

  imageUrl: z
    .object({
      url: z.string(),
      fileKey: z.string(),
      uploadId: z.string(),
    })
    .optional(),
});

export type TopicFormValues = z.infer<typeof TopicFormSchema>;
