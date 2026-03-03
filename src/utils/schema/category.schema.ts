import { z } from "zod";

export const CategoryFormSchema = z.object({
  title: z
    .string()
    .nonempty("Title is required")
    .min(3, "Title must be at least 3 characters")
    .max(50, "Title must be less than 50 characters"),

  description: z
    .string()
    .nonempty("Description is required")
    .min(3, "Description must be at least 3 characters")
    .max(500, "Description must be less than 500 characters"),

  slug: z.string().nonempty("Slug is required"),
  // imageUrl: z
  //   .string()
  //   .nonempty("Image URL Required!!")
  //   .refine((val) => !val || /^https?:\/\/.+/.test(val), {
  //     message: "Invalid image URL",
  //   }),

  imageUrl: z
    .object({
      url: z.string(),
      fileKey: z.string(),
      uploadId: z.string(),
    })
    .optional(),
});

export type CategoryFormValues = z.infer<typeof CategoryFormSchema>;
