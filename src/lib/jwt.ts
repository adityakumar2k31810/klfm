// src/lib/jwt.ts
import jwt from "jsonwebtoken";
export const runtime = "nodejs";
export const generateToken = (payload: object) => {
  return jwt.sign(payload, process.env.JWT_SECRET!, {
    expiresIn: "7d",
  });
};