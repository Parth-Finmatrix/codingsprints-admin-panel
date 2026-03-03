import { z } from "zod";

export const TutorialOverviewSchema = z.object({
  title: z.string().min(3),
  slug: z.string().min(3),
  technologyId: z.string().min(1, "Technology is required"),
  content: z.string().refine(
    (value) => {
      const stripped = value
        .replace(/<(.|\n)*?>/g, "")
        .replace(/&nbsp;/g, "")
        .trim();
      return stripped.length > 0;
    },
    { message: "Content is required" }
  ),
});

export type TutorialOverviewValues = z.infer<typeof TutorialOverviewSchema>;
