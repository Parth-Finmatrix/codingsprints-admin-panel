import { z } from "zod";

export const SectionFormSchema = z.object({
  title: z.string().nonempty("Section title is required"),
  slug: z
    .string()
    .min(3, "Slug is required")
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug must be lowercase and hyphen separated",
    ),
  technology: z.string().min(1, "Technology is required"),

  imageUrl: z
    .object({
      url: z.string(),
      fileKey: z.string(),
      uploadId: z.string(),
    })
    .optional(),
});

export type SectionFormValues = z.infer<typeof SectionFormSchema>;
