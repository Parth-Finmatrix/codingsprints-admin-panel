import { z } from "zod";

export const MFASchema = z.object({
  pin: z.string().min(6, {
    message: "Your one-time password must be 6 characters.",
  }),
});

export type MFASchemaValue = z.infer<typeof MFASchema>;
