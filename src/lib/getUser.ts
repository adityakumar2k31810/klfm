// src/lib/getUser.ts
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
export const runtime = "nodejs";
export const getUser = async () => {
  try {
    const token = (await cookies()).get("token")?.value;

    if (!token) return null;

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET!
    ) as any;

    return decoded;
  } catch {
    return null;
  }
};