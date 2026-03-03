"use client";
import { useState } from "react";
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
import { FaFacebook, FaGoogle } from "react-icons/fa";
import { Eye, EyeOff, Loader } from "lucide-react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-toastify";
import { LoginMutateFn } from "@/utils/services/auth.service";
import { waitForSession } from "@/utils/common/commonClientFun";
import { showError, showSuccess } from "@/utils/providers/toast";
import { LoginFunc } from "@/utils/common/commonFunc";
import { LoginResult } from "@/utils/types/auth";
import { ca } from "zod/v4/locales";
import { loginFormValues, loginSchema } from "@/utils/schema/login.schema";

const LoginForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const { data, mutate, isPending } = LoginMutateFn();

  const redirectUrl = searchParams.get("redirect") || "/home";

  const callbackUrl = searchParams.get("callbackUrl");

  const form = useForm<loginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values: loginFormValues) => {
    console.log("loginFormValues =>", values);

    try {
      const result: LoginResult = await LoginFunc(values, callbackUrl);

      if (!result.success) {
        form.reset();
        setAuthError(result.error);
        showError(result.error);
        setIsSubmitting(false);
        return;
      }

      const session = await waitForSession();

      if (!session || !session.user) {
        setIsSubmitting(false);
        return showError("Session not found after login. Please try again.");
        // return;
      }

      console.log("session form login form =>", session);

      const user = session.user;
      showSuccess("Login successful...!!");
      setIsSubmitting(false);

      // Redirect based on role
      if (user.isAdmin) router.push("/admin/tutorials/categories");

      // if (user) {
      //   console.log("user hello", user.roles);
      //   //  when email is not verify
      //   if (!user?.isEmailVerified) {
      //     return toast.error("Email Not Verify...Please verify it!!");
      //   }
      // }
      // if (!user) {
      //   if (user?.mfaRequired) {
      //     console.log("response?.data?.mfaRequired =>", user);
      //     return router.replace(
      //       `/auth/verify-mfa?email=${values.email}&redirect=${redirectUrl}`,
      //     );
      //   }
      // }
    } catch (error: any) {
      console.log("error =>", error);
      showError(error.message);
    }

    // mutate(values, {
    //   onSuccess: (response) => {
    //     console.log(response);

    //     // if (response?.data?.user) {
    //     //   // when email is not verify
    //     //   if (!response?.data?.user?.isEmailVerified) {
    //     //     return toast.error("Email Not Verify...Please verify it!!");
    //     //   }
    //     //   toast.success(response?.data?.message);

    //     //   return router.replace(redirectUrl);
    //     // }

    //     // if (!response?.data?.user) {
    //     //   if (response?.data?.mfaRequired) {
    //     //     console.log(
    //     //       "response?.data?.mfaRequired =>",
    //     //       response?.data?.mfaRequired,
    //     //     );
    //     //     return router.replace(
    //     //       `/auth/verify-mfa?email=${values.email}&redirect=${redirectUrl}`,
    //     //     );
    //     //   }
    //     // }
    //   },
    //   onError: (error: any) => {
    //     toast.error(error.message);
    //   },
    // });
  };

  return (
    <div className="flex items-center justify-center px-6">
      <div className="w-full max-w-md space-y-6">
        {/* Logo */}
        <div className="flex items-center gap-2 text-xl font-semibold">
          <span className="text-white">✳</span>
          <span>Codingsprints</span>
        </div>

        <div>
          {/* <h1 className="text-3xl font-bold">Sign In to Codingsprints</h1> */}
          <p className="text-muted-foreground text-sm">
            Welcome back! Please enter your details
          </p>
        </div>

        {/* Social Login */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Button variant="outline">
            <FaGoogle className="mr-2" /> Google
          </Button>

          <Button variant="outline">
            <FaFacebook className="mr-2 text-blue-500" /> Facebook
          </Button>
        </div>

        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-border" />
          <span className="text-sm text-muted-foreground">or</span>
          <div className="h-px flex-1 bg-border" />
        </div>

        {/* FORM */}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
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

            {/* Forgot Password */}
            <div className="text-right">
              <Link
                href="/forgot-password"
                className="text-sm text-primary hover:underline"
              >
                Forgot your password?
              </Link>
            </div>

            {/* <Button type="submit" className="w-full">
                Sign in to Codingsprints
              </Button> */}
            <Button type="submit" disabled={isPending} className="w-full">
              {isPending && <Loader className="animate-spin" />}
              Sign in to codingsprints
            </Button>
          </form>
        </Form>

        <p className="text-center text-sm text-muted-foreground">
          Don’t have an account?{" "}
          <Link className="underline cursor-pointer" href={"/auth/register"}>
            Sign up
          </Link>
        </p>
        {/* Terms */}
        <p className="text-center text-xs text-muted-foreground leading-relaxed">
          By signing in, you agree to our{" "}
          <Link href="/terms" className="underline hover:text-primary">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="underline hover:text-primary">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </div>
  );
};

export default LoginForm;
