import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
export const runtime = "edge";

// define token structure
interface AuthUser {
  id?: string;
  name: string;
  role: "manager" | "owner";
}

// 🔑 verify token from cookies
export const verifyToken = async (): Promise<AuthUser | null> => {
  try {
    // 1. get cookie
    const token = (await cookies()).get("token")?.value;

    // 2. if no token → not logged in
    if (!token) return null;

    // 3. verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET!
    ) as AuthUser;

    return decoded;
  } catch (error) {
    return null;
  }
};

// check if user is logged in
export const requireAuth = async () => {
  const user = await verifyToken();

  if (!user) {
    return {
      error: Response.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      ),
    };
  }

  return { user };
};

export const requireManager = async () => {
  const result = await requireAuth();

  // if not logged in
  if ("error" in result) return result;

  // check role
  if (result.user.role !== "manager") {
    return {
      error: Response.json(
        { success: false, message: "Manager access only" },
        { status: 403 }
      ),
    };
  }

  return result;
};

export const requireOwner = async () => {
  const result = await requireAuth();

  if ("error" in result) return result;

  if (result.user.role !== "owner") {
    return {
      error: Response.json(
        { success: false, message: "Owner access only" },
        { status: 403 }
      ),
    };
  }

  return result;
};