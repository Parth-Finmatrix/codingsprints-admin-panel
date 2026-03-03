import axios, { AxiosError } from "axios";
import { getSession, signOut } from "next-auth/react";
import { getAxiosErrorMessage } from "./getAxiosErrorMessage";

const APIAxios = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api",
  withCredentials: true,
  timeout: 10000,
});

/* ------------------------------------------------------------------ */
/* 🔄 Refresh handling state */
/* ------------------------------------------------------------------ */

let isRefreshing = false;
let failedQueue: {
  resolve: (value?: unknown) => void;
  reject: (reason?: any) => void;
}[] = [];

const processQueue = (error: any = null) => {
  failedQueue.forEach((promise) => {
    error ? promise.reject(error) : promise.resolve();
  });
  failedQueue = [];
};

/* ------------------------------------------------------------------ */
/* 🚪 Centralized logout handler */
/* ------------------------------------------------------------------ */

const forceLogout = async () => {
  try {
    await APIAxios.post("/auth/logout");
  } catch (_) {
    // ignore logout API errors
  } finally {
    await signOut({ callbackUrl: "/auth/login" });
  }
};

/* ------------------------------------------------------------------ */
/* 📤 Request interceptor */
/* ------------------------------------------------------------------ */

APIAxios.interceptors.request.use(
  async (config) => {
    const session = await getSession();

    if (session?.user?.accessKey) {
      config.headers.Authorization = `Bearer ${session.user.accessKey}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

/* ------------------------------------------------------------------ */
/* 📥 Response interceptor */
/* ------------------------------------------------------------------ */

APIAxios.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<any>) => {
    console.log("axios error =>", error);

    const originalRequest: any = error.config;
    const status = error.response?.status;
    const code = error.response?.data?.code;
    const message = getAxiosErrorMessage(error);

    console.error("Axios Error", error, {
      status,
      code,
      message,
      data: error.response?.data,
    });

    /* -------------------------------------------------------------- */
    /* 🔁 ACCESS TOKEN EXPIRED → REFRESH */
    /* -------------------------------------------------------------- */

    if (
      status === 401 &&
      code === "ACCESS_TOKEN_EXPIRED" &&
      !originalRequest._retry
    ) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({
            resolve: () => resolve(APIAxios(originalRequest)),
            reject,
          });
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        await APIAxios.get("/auth/refresh");
        processQueue();
        return APIAxios(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError);
        await forceLogout();
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    /* -------------------------------------------------------------- */
    /* ❌ UNRECOVERABLE AUTH ERRORS → LOGOUT */
    /* -------------------------------------------------------------- */

    if (
      status === 401 &&
      [
        "ACCESS_TOKEN_NOT_FOUND",
        "ACCESS_TOKEN_INVALID",
        "REFRESH_TOKEN_NOT_FOUND",
        "REFRESH_TOKEN_EXPIRED",
        "REFRESH_TOKEN_INVALID",
      ].includes(code)
    ) {
      await forceLogout();
      return Promise.reject(error);
    }

    /* -------------------------------------------------------------- */
    /* 🚫 FORBIDDEN */
    /* -------------------------------------------------------------- */

    if (status === 403) {
      await forceLogout();
      return Promise.reject(error);
    }

    return Promise.reject(error);
  },
);

export default APIAxios;
