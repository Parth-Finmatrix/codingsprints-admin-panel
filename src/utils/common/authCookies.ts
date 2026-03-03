import { cookies } from "next/headers";

const isProd = process.env.NODE_ENV === "production";

console.log("is Production ->", isProd);

export const setAuthCookies = async (
  accessToken: string,
  refreshToken: string,
) => {
  const cookieStore = cookies();

  (await cookieStore).set("accessToken", accessToken, {
    httpOnly: false,
    sameSite: "lax",
    secure: isProd,
    path: "/",
    // maxAge: 60 * 15, // 15 minutes
    maxAge: 60 * 60 * 3, // 1 hours
  });

  (await cookieStore).set("refreshToken", refreshToken, {
    httpOnly: false,
    sameSite: "lax",
    secure: isProd,
    path: "/",
    // maxAge: 60 * 60 * 12, // 12 hours
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
};

export const clearAuthCookies = async () => {
  const cookieStore = cookies();
  (await cookieStore).delete("accessToken");
  (await cookieStore).delete("refreshToken");
};
