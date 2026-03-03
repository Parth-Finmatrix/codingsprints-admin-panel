"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { FaGoogle, FaFacebook, FaGithub, FaApple } from "react-icons/fa";
import { ArrowRight, Eye, EyeOff, Loader, MailCheckIcon } from "lucide-react";
import Link from "next/link";
import { useMutation } from "@tanstack/react-query";
import { RegisterMutateFn } from "@/utils/services/auth.service";
import { toast } from "react-toastify";
import {
  RegisterFormValues,
  registerFormSchema,
} from "@/utils/schema/register.schema";

const RegisterForm = () => {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const { mutate, isPending } = RegisterMutateFn();

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      IsAgree: true,
      role: "ADMIN",
    },
  });

  function onSubmit(values: RegisterFormValues) {
    console.log(values);

    mutate(values, {
      onSuccess: () => {
        setIsSubmitted(true);
        toast.success("Admin Register Successfully!!");
      },
      onError: (error) => {
        console.log(error);
        toast.error(error.message);
      },
    });
  }

  return (
    <div className="flex items-center justify-center px-6">
      {!isSubmitted ? (
        <div className="w-full max-w-md space-y-6">
          {/* Logo */}
          <div className="flex items-center gap-2 text-xl font-semibold">
            <span className="text-white">✳</span>
            <span>Codingsprints</span>
          </div>

          <div>
            <h1 className="text-3xl font-bold">Sign Up to Codingsprints</h1>
            <p className="text-muted-foreground text-sm">
              Please enter your details to sign up
            </p>
          </div>

          {/* Social Buttons */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Button variant="outline">
              <FaGoogle className="mr-2" /> Google
            </Button>

            <Button variant="outline">
              <FaFacebook className="mr-2 text-blue-500" /> Facebook
            </Button>

            {/* <Button variant="outline">
              <FaGithub className="mr-2" /> GitHub
            </Button> */}

            {/* <Button variant="outline">
              <FaApple className="mr-2" /> Apple
            </Button> */}
          </div>

          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-sm text-muted-foreground">or</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          {/* FORM */}
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              {/* Name */}
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name*</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter your name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Email */}
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email address*</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter your email" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Password */}
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password*</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type={showPassword ? "text" : "password"}
                          placeholder="••••••••"
                          {...field}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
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

              {/* Confirm Password */}
              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Confirm Password*</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type={showConfirmPassword ? "text" : "password"}
                          placeholder="••••••••"
                          {...field}
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setShowConfirmPassword(!showConfirmPassword)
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

              {/* Terms */}
              <FormField
                control={form.control}
                name="IsAgree"
                render={({ field }) => (
                  <FormItem className="flex items-center gap-2 space-y-0">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <FormLabel className="text-sm">
                      I agree to{" "}
                      <span className="underline">privacy policy</span> &{" "}
                      <span className="underline">terms</span>
                    </FormLabel>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" disabled={isPending} className="w-full">
                {isPending && <Loader className="animate-spin" />}
                Sign up to Codingsprints
              </Button>
            </form>
          </Form>

          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link className="underline cursor-pointer" href={"/login"}>
              Log in
            </Link>
          </p>
        </div>
      ) : (
        <div className="w-full h-[80vh] flex flex-col gap-2 items-center justify-center rounded-md">
          <div className="size-12">
            <MailCheckIcon size="48px" className="animate-bounce" />
          </div>
          <h2 className="text-xl tracking-[-0.16px] dark:text-[#fcfdffef] font-bold">
            Check your email
          </h2>
          <p className="mb-2 text-center text-sm text-muted-foreground dark:text-[#f1f7feb5] font-normal">
            We just sent a verification link to {form.getValues().email}.
          </p>
          <Link href="/auth/login">
            <Button className="h-10">
              Go to login
              <ArrowRight />
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default RegisterForm;
