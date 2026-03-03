import { z } from "zod";

export const forgotPasswordSchema = z.object({
  email: z
    .email("Please enter a valid email address.")
    .toLowerCase()
    .nonempty("Email address is required.")
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email address.")
    .trim()
    .nonempty("Email is Required"),
});

export type ForgotPasswordValue = z.infer<typeof forgotPasswordSchema>;
