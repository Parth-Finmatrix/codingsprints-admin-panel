"use server";

import { loginFormValues, loginSchema } from "../schema/login.schema";
import { signIn } from "../auth/auth";
import { LoginResult } from "../types/auth";

export const LoginFunc = async (
  values: loginFormValues,
  callbackUrl: string | null,
): Promise<LoginResult> => {
  const validatedFields = loginSchema.safeParse(values);

  if (!validatedFields.success) {
    return { success: false, error: "Invalid fields" };
  }

  const { email, password } = validatedFields.data;

  const result = await signIn("credentials", {
    email,
    password,
    redirect: false,
    callbackUrl: callbackUrl ?? undefined,
  });

  if (!result || result.error) {
    return {
      success: false,
      error: "Authentication failed: Invalid credentials",
    };
  }

  return { success: true };
};
