"use client";
import { getSession } from "next-auth/react";

export const waitForSession = async (maxAttempts = 5, delayMs = 500) => {
  for (let i = 0; i < maxAttempts; i++) {
    const session = await getSession();
    if (session) return session;
    await new Promise((res) => setTimeout(res, delayMs));
  }
  return null;
};

export const formatToYMD = (date: Date | string) => {
  const d = new Date(date);

  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};
