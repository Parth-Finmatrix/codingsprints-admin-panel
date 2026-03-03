import { AuthError, NextAuthConfig, User } from "next-auth";
import Credentials from "next-auth/providers/credentials";

const authConfig = {
  providers: [
    Credentials({
      name: "credentials",

      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials): Promise<User | null> {
        if (!credentials?.email || !credentials?.password) {
          throw new AuthError("Missing credentials");
        }

        // 🔥 Call your backend login API
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/auth/login`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: credentials.email,
              password: credentials.password,
            }),
          },
        );

        if (!response.ok) {
          if (response.status === 401) {
            throw new AuthError("Authentication failed: Invalid credentials");
          }
          return null;
        }

        const userData = await response.json();
        console.log("User data:", userData);

        /**
         * Expected API response
         * {
         *   user: { id, name, email, role }
         *   accessToken: "xxx"
         *   refreshToken: "yyy"
         * }
         */

        return {
          userId: userData?.data?.userDto?._id,
          name: userData?.data?.userDto?.name,
          email: userData?.data?.userDto?.email,
          roles: userData?.data?.userDto?.role,
          isEmailVerified: userData?.data?.userDto?.isEmailVerified,
          enable2FA: userData?.data?.userDto?.userPreferences?.enable2FA,
          emailNotification:
            userData?.data?.userDto?.userPreferences?.emailNotification,
          accessKey: userData?.data?.userDto?.accessKey,
          mfaRequired: userData?.data?.userDto?.mfaRequired,
          isAdmin: userData?.data?.userDto?.role?.includes("ADMIN"),
          isUser: userData?.data?.userDto?.role?.includes("USER"),

          //   refreshToken: data.refreshToken,
        };
      },
    }),
  ],

  callbacks: {
    // 🔐 Save tokens in JWT
    async jwt({ token, user, session }) {
      // console.log("JWT Callback: User before:", session, user, token);
      if (!token.sub) return token;
      if (user) {
        token.userId = user.userId;
        token.name = user.name;
        token.email = user.email;
        token.roles = user.roles;
        token.isAdmin = user.isAdmin;
        token.isUser = user.isUser;
        token.accessKey = user.accessKey;
        token.emailNotification = user.emailNotification;
        token.isEmailVerified = user.isEmailVerified;
        token.enable2FA = user.enable2FA;
        token.mfaRequired = user.mfaRequired;
      }
      return token;
    },

    // 📦 Expose session to client
    async session({ session, token }) {
      // console.log("Session Callback: Session before:", session, token);
      if (session.user) {
        session.user.id = token.sub;
        session.user.userId = token.userId;
        session.user.name = token.name;
        session.user.email = token.email;
        session.user.roles = token.roles;
        session.user.isAdmin = token.isAdmin;
        session.user.isUser = token.isUser;
        session.user.accessKey = token.accessKey;
        session.user.isEmailVerified = token.isEmailVerified;
        session.user.emailNotification = token.emailNotification;
        session.user.enable2FA = token.enable2FA;
        session.user.mfaRequired = token.mfaRequired;
      }
      return session;
    },
  },

  pages: {
    signIn: "/auth/login",
  },
  jwt: {
    maxAge: 60 * 60 * 3,
  },
  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 3, // 2min
  },
} satisfies NextAuthConfig;

export default authConfig;
