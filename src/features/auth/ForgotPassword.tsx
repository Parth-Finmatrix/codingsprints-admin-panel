"use client";

import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, MailCheckIcon, Loader } from "lucide-react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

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
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import {
  forgotPasswordSchema,
  ForgotPasswordValue,
} from "@/lib/validations/forgotpassword.schema";
import { ForgotPasswordMutateFn } from "@/utils/services/auth.service";

export default function ForgotPassword() {
  const params = useSearchParams();
  const email = params.get("email");

  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<ForgotPasswordValue>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: email || "",
    },
  });

  const { mutate, isPending } = ForgotPasswordMutateFn();

  const onSubmit = (values: z.infer<typeof forgotPasswordSchema>) => {
    console.log(values);

    mutate(values, {
      onSuccess: () => {
        setIsSubmitted(true);
        toast.success("password reset link to Your Email Address");
      },
      onError: (error: any) => {
        toast.error(error?.message || "Something went wrong");
      },
    });
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-background">
      {/* LEFT – FORGOT PASSWORD CONTENT */}
      <div className="flex items-center justify-center px-6">
        {!isSubmitted ? (
          <div className="w-full max-w-md space-y-6">
            {/* Logo / Company */}
            <div className="flex items-center gap-2 text-xl font-semibold">
              <span className="text-white">✳</span>
              <span>Codingsprints</span>
            </div>

            <div>
              <h1 className="text-3xl font-bold">Reset your password</h1>
              <p className="text-muted-foreground text-sm">
                Enter your email and we’ll send you instructions to reset your
                password.
              </p>
            </div>

            <Form {...form}>
              <form
                className="flex flex-col gap-5"
                onSubmit={form.handleSubmit(onSubmit)}
              >
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email address</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="you@codingsprints.com"
                          autoComplete="off"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  disabled={isPending}
                  className="w-full h-11 font-semibold"
                >
                  {isPending && <Loader className="mr-2 animate-spin" />}
                  Send reset instructions
                </Button>
              </form>
            </Form>

            <p className="text-sm text-muted-foreground">
              Remembered your password?{" "}
              <Link href="/signin" className="underline hover:text-primary">
                Sign in
              </Link>
            </p>
          </div>
        ) : (
          <div className="w-full max-w-md text-center space-y-4">
            <MailCheckIcon size={48} className="mx-auto animate-bounce" />
            <h2 className="text-2xl font-bold">Check your email</h2>
            <p className="text-sm text-muted-foreground">
              We just sent a password reset link to{" "}
              <span className="font-medium">{form.getValues().email}</span>.
            </p>
            <Link href="/signin">
              <Button className="h-11">
                Go to login <ArrowRight className="ml-2" />
              </Button>
            </Link>
          </div>
        )}
      </div>

      {/* RIGHT – IMAGE */}
      <div className="hidden lg:block relative">
        <Image
          src="https://images.unsplash.com/photo-1556761175-4b46a572b786"
          alt="Office Team"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>
    </div>
  );
}
