import LoginForm from "@/features/auth/LoginForm";
import Image from "next/image";

export default function LoginPage() {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-background">
      <div className="hidden lg:block relative">
        <Image
          src="https://images.unsplash.com/photo-1590650516494-0c8e4a4dd67e"
          alt="Professional Team"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>
      <LoginForm />
    </div>
  );
}
