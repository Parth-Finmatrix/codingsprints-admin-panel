import NextAuth, { DefaultSession } from "next-auth";
import "next-auth/jwt";
import "next-auth";

declare module "next-auth" {
  type Permission = {
    action: "create" | "read" | "update" | "delete";
    resource: "transactions" | "payouts" | "merchants" | "settlements";
  };

  interface User {
    userId: string;
    name: string;
    email: string;
    roles: string;
    isAdmin: boolean;
    isUser: boolean;
    accessKey: string;
    isEmailVerified: boolean;
    enable2FA: boolean;
    emailNotification: boolean;
    mfaRequired: boolean;
  }

  interface Session extends DefaultSession {
    user: User & {
      userId: string;
      name: string;
      email: string;
      roles: string;
      isAdmin: boolean;
      isUser: boolean;
      accessKey: string;
      isEmailVerified: boolean;
      enable2FA: boolean;
      emailNotification: boolean;
      mfaRequired: boolean;
    };
  }

  export type UserSession = DefaultSession["user"];
  export interface Session {
    user: UserSession;
  }

  interface CredentialsInputs {
    email: string;
    password: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    sub: string;
    userId: string;
    name: string;
    email: string;
    roles: string;
    isAdmin: boolean;
    isUser: boolean;
    accessKey: string;
    isEmailVerified: boolean;
    enable2FA: boolean;
    emailNotification: boolean;
    mfaRequired: boolean;
  }
}
