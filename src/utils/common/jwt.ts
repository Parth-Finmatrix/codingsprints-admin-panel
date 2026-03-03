import jwt from "jsonwebtoken";
import { Types } from "mongoose";

const ACCESS_TOKEN_EXPIRY = "3h";
const REFRESH_TOKEN_EXPIRY = "12h";

const JWT_SECRET = process.env.JWT_ACCESS_SECRET!;
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET!;

export interface JwtPayload {
  userId: Types.ObjectId;
  businessId: Types.ObjectId;
  walletId: Types.ObjectId;
  role: "ADMIN" | "USER";
}

export const signAccessToken = (payload: JwtPayload) => {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: ACCESS_TOKEN_EXPIRY,
  });
};

export const signRefreshToken = (payload: JwtPayload) => {
  return jwt.sign(payload, JWT_REFRESH_SECRET, {
    expiresIn: REFRESH_TOKEN_EXPIRY,
  });
};

export const verifyAccessToken = (token: string) => {
  try {
    return jwt.verify(token, JWT_SECRET) as JwtPayload;
  } catch (error: any) {
    if (error.name === "TokenExpiredError") {
      throw new Error("ACCESS_TOKEN_EXPIRED");
    }
    throw new Error("INVALID_ACCESS_TOKEN");
  }

  // return jwt.verify(token, JWT_SECRET) as JwtPayload;
};

export const verifyRefreshToken = (token: string) => {
  try {
    return jwt.verify(token, JWT_REFRESH_SECRET) as JwtPayload;
  } catch (error: any) {
    if (error.name === "TokenExpiredError") {
      throw new Error("REFRESH_TOKEN_EXPIRED");
    }
    throw new Error("INVALID_REFRESH_TOKEN");
  }

  // return jwt.verify(token, JWT_REFRESH_SECRET) as JwtPayload;
};
