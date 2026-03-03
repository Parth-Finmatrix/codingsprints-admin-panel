import { ZodError } from "zod";

export const isZodError = (error: any): error is ZodError => {
  return error && error.name === "ZodError";
};
