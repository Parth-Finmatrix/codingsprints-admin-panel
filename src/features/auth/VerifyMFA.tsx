"use client";

import React from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { Button } from "@/components/ui/button";
import { ArrowRight, Loader } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import Image from "next/image";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { MFASchema, MFASchemaValue } from "@/lib/validations/mfa.schema";
import { VerifyMFALoginMutationFn } from "@/utils/services/auth.service";

export default function VerifyMfa() {
  const router = useRouter();
  const params = useSearchParams();
  const email = params.get("email");
  const redirectUrl =
    params.get("redirect") && params.get("redirect") !== "/"
      ? params.get("redirect")!
      : "/home";

  const { mutate, isPending, data } = VerifyMFALoginMutationFn();

  const form = useForm<MFASchemaValue>({
    resolver: zodResolver(MFASchema),
    defaultValues: { pin: "" },
  });

  const onSubmit = async (values: MFASchemaValue) => {
    if (!email) {
      router.replace("/login");
      return;
    }
    const data = {
      code: values.pin,
      email: email,
    };
    mutate(data, {
      onSuccess: (response) => {
        router.replace(redirectUrl);
        toast.success(response?.data?.data?.message);
      },
      onError: (error) => {
        toast.error(error.message);
      },
    });
  };

  return (
    <main className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      {/* LEFT – MFA FORM */}
      <div className="flex flex-col justify-center px-6 sm:px-12 lg:px-20 bg-background">
        <div className="max-w-md w-full">
          {/* Branding */}
          <h1 className="text-2xl font-bold mb-1">CodingSprints</h1>
          <p className="text-muted-foreground text-sm mb-8">
            Build. Ship. Scale.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-xl font-semibold mb-2">
              Multi-Factor Authentication
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              Enter the 6-digit code from your authenticator app.
            </p>

            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                <FormField
                  control={form.control}
                  name="pin"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>One-time code</FormLabel>
                      <FormControl>
                        <motion.div
                          initial={{ scale: 0.9, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.4 }}
                          className="flex justify-center"
                        >
                          <InputOTP
                            maxLength={6}
                            pattern={REGEXP_ONLY_DIGITS}
                            {...field}
                            className="text-lg"
                          >
                            <InputOTPGroup>
                              {[0, 1].map((i) => (
                                <InputOTPSlot
                                  key={i}
                                  index={i}
                                  className="w-12 h-12 text-lg"
                                />
                              ))}
                            </InputOTPGroup>
                            <InputOTPGroup>
                              {[2, 3].map((i) => (
                                <InputOTPSlot
                                  key={i}
                                  index={i}
                                  className="w-12 h-12 text-lg"
                                />
                              ))}
                            </InputOTPGroup>
                            <InputOTPGroup>
                              {[4, 5].map((i) => (
                                <InputOTPSlot
                                  key={i}
                                  index={i}
                                  className="w-12 h-12 text-lg"
                                />
                              ))}
                            </InputOTPGroup>
                          </InputOTP>
                        </motion.div>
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
                  Continue
                  <ArrowRight className="ml-2" />
                </Button>

                <Button
                  type="button"
                  variant="ghost"
                  className="w-full"
                  onClick={() => router.replace("/login")}
                >
                  Return to sign in
                </Button>
              </form>
            </Form>
          </motion.div>
        </div>
      </div>

      {/* RIGHT – IMAGE */}
      <div className="relative hidden md:block">
        <Image
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
          alt="Office Team"
          fill
          className="object-cover"
          priority
        />

        <div className="absolute inset-0 bg-black/40 flex items-end p-10">
          <div className="text-white">
            <h2 className="text-3xl font-bold">CodingSprints</h2>
            <p className="text-sm opacity-90">
              Secure access for high-performance teams.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
