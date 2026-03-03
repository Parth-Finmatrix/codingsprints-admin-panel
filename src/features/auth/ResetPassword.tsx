"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useSearchParams, useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Eye, EyeOff, Frown, Loader } from "lucide-react";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "react-toastify";
import { ResetPasswordMutateFn } from "@/utils/services/auth.service";

export default function ResetPassword() {
  const router = useRouter();
  const params = useSearchParams();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const code = params.get("code");
  const exp = Number(params.get("exp"));
  const now = Date.now();

  const isValid = code && exp && exp > now;

  const { mutate, isPending } = ResetPasswordMutateFn();

  const formSchema = z
    .object({
      password: z.string().min(6, "Password must be at least 6 characters"),
      confirmPassword: z.string().min(6, "Confirm your password"),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: "Passwords do not match",
      path: ["confirmPassword"],
    });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    if (!code) return;

    mutate(
      { password: values.password, verificationCode: code },
      {
        onSuccess: () => {
          toast.success("Password reset successfully");
          router.replace("/home");
        },
        onError: (error: any) => {
          toast.error(error.message || "Something went wrong");
        },
      },
    );
  };

  return (
    <main className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      {/* LEFT – FORM */}
      <div className="flex flex-col justify-center px-6 sm:px-12 lg:px-20 bg-background">
        <div className="max-w-md w-full">
          {/* Brand */}
          <h1 className="text-2xl font-bold mb-1">CodingSprints</h1>
          <p className="text-muted-foreground text-sm mb-8">
            Build. Ship. Scale.
          </p>

          {isValid ? (
            <>
              <h2 className="text-xl font-semibold mb-2">
                Set up a new password
              </h2>
              <p className="text-sm text-muted-foreground mb-6">
                Your new password must be different from your previous one.
              </p>

              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-5"
                >
                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>New Password</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Input
                              type={showPassword ? "text" : "password"}
                              placeholder="Enter new password"
                              {...field}
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword((prev) => !prev)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                            >
                              {showPassword ? (
                                <EyeOff size={18} />
                              ) : (
                                <Eye size={18} />
                              )}
                            </button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="confirmPassword"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Confirm Password</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Input
                              type={showConfirmPassword ? "text" : "password"}
                              placeholder="Confirm new password"
                              {...field}
                            />
                            <button
                              type="button"
                              onClick={() =>
                                setShowConfirmPassword((prev) => !prev)
                              }
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                            >
                              {showConfirmPassword ? (
                                <EyeOff size={18} />
                              ) : (
                                <Eye size={18} />
                              )}
                            </button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    disabled={isPending}
                    className="w-full h-10 font-semibold"
                  >
                    {isPending && <Loader className="animate-spin mr-2" />}
                    Update Password
                  </Button>
                </form>
              </Form>
            </>
          ) : (
            <div className="flex flex-col items-center text-center gap-3">
              <Frown className="text-red-500 size-12 animate-bounce" />
              <h2 className="text-xl font-bold">
                Invalid or expired reset link
              </h2>
              <p className="text-sm text-muted-foreground">
                Please request a new password reset link.
              </p>
              <Link href="/forgot-password?email=">
                <Button className="mt-2">
                  <ArrowLeft className="mr-2" />
                  Go to Forgot Password
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT – IMAGE */}
      <div className="relative hidden md:block">
        <Image
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
          alt="Office Team"
          fill
          className="object-cover"
          priority
        />

        {/* Overlay Branding */}
        <div className="absolute inset-0 bg-black/40 flex items-end p-10">
          <div className="text-white">
            <h2 className="text-3xl font-bold">CodingSprints</h2>
            <p className="text-sm opacity-90">
              Empowering teams to build world-class products.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
