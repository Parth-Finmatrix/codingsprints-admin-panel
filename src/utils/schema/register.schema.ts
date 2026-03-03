import { z } from "zod";

export const registerFormSchema = z
  .object({
    name: z
      .string()
      .nonempty("Company name is required.")
      .min(3, "Company name must be at least 3 characters long.")
      .max(100, "Company name cannot exceed 100 characters.")
      .trim(),

    email: z
      .email("Please enter a valid email address.")
      .toLowerCase()
      .nonempty("Email address is required.")
      .regex(
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Please enter a valid email address.",
      )
      .trim(),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters long.")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter.")
      .regex(/[0-9]/, "Password must contain at least one number.")
      .regex(
        /[^A-Za-z0-9]/,
        "Password must contain at least one special character (e.g., !, @, #, $, etc.).",
      ),
    confirmPassword: z
      .string()
      .min(8, "Confirm password must be at least 8 characters long.")
      .regex(
        /[A-Z]/,
        "Confirm Password must contain at least one uppercase letter.",
      )
      .regex(/[0-9]/, "Confirm Password must contain at least one number.")
      .regex(
        /[^A-Za-z0-9]/,
        "Confirm Password must contain at least one special character (e.g., !, @, #, $, etc.).",
      ),

    role: z.literal("ADMIN", {
      message: "Only admin registration is allowed",
    }),

    IsAgree: z.boolean().refine((v: boolean) => v === true, {
      message: "You must accept the terms",
    }),
    //   .default(true),
  })
  .refine(
    (data: { password: string; confirmPassword: string }) =>
      data.password === data.confirmPassword,
    {
      message: "Password and confirm password do not match",
      path: ["confirmPassword"],
    },
  );

export type RegisterFormValues = z.infer<typeof registerFormSchema>;
