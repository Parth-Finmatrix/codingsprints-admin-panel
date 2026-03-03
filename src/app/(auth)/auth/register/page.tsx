import RegisterForm from "@/features/auth/RegisterForm";
import Image from "next/image";
import React from "react";

const RegisterPage = () => {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-background">
      <div className="hidden lg:block relative">
        <Image
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
          alt="Professional Team"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>
      <RegisterForm />
    </div>
  );
};

export default RegisterPage;
