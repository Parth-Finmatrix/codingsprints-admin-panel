"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center text-center px-4">
      <span className="bg-gradient-to-b from-foreground to-transparent bg-clip-text text-[8rem] font-extrabold leading-none text-transparent">
        404
      </span>

      <h2 className="my-2 text-2xl font-bold">Something&apos;s missing</h2>

      <p className="max-w-md text-muted-foreground">
        Sorry, the page you are looking for doesn&apos;t exist or has been
        moved.
      </p>

      <div className="mt-8 flex gap-2">
        <Button onClick={() => router.back()} size="lg">
          Go back
        </Button>

        <Button
          onClick={() => router.push("/dashboard")}
          variant="ghost"
          size="lg"
        >
          Back to Home
        </Button>
      </div>
    </div>
  );
}
