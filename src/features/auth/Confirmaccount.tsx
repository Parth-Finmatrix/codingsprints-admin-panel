"use client";

import { Button } from "@/components/ui/button";
import { Loader } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { toast } from "react-toastify";
import { VerifyAccountMutateFn } from "@/utils/services/auth.service";

export default function ConfirmAccount() {
  const router = useRouter();
  const params = useSearchParams();
  const code = params.get("code");

  const { mutate, isPending } = VerifyAccountMutateFn();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!code) {
      toast.error("Confirmation token not found");
      return;
    }

    mutate(
      { code },
      {
        onSuccess: () => {
          toast.success("Account confirmed successfully");
          router.replace("/login");
        },
        onError: (error: any) => {
          toast.error(error?.message || "Something went wrong");
        },
      },
    );
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-background">
      {/* LEFT – CONFIRM CONTENT */}
      <div className="flex items-center justify-center px-6">
        <div className="w-full max-w-md space-y-6">
          {/* Logo / Company */}
          <div className="flex items-center gap-2 text-xl font-semibold">
            <span className="text-white">✳</span>
            <span>Codingsprints</span>
          </div>

          <div>
            <h1 className="text-3xl font-bold">Confirm your account</h1>
            <p className="text-muted-foreground text-sm">
              Click the button below to activate your Codingsprints account.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <Button
              disabled={isPending}
              type="submit"
              className="w-full h-11 font-semibold"
            >
              {isPending && <Loader className="mr-2 animate-spin" />}
              Confirm Account
            </Button>
          </form>

          <p className="text-sm text-muted-foreground">
            If you face any issues, contact{" "}
            <Link
              href="mailto:support@codingsprints.com"
              className="underline hover:text-primary"
            >
              support@codingsprints.com
            </Link>
          </p>
        </div>
      </div>

      {/* RIGHT – IMAGE */}
      <div className="hidden lg:block relative">
        <Image
          src="https://images.unsplash.com/photo-1556761175-b413da4baf72"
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
