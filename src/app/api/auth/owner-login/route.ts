import { NextResponse } from "next/server";
import { generateToken } from "@/lib/jwt";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    // 1. get data
    const { name, password } = await req.json();

    // 2. validate
    if (!name || !password) {
      return NextResponse.json(
        { success: false, message: "Name and password required" },
        { status: 400 }
      );
    }

    // 3. check credentials
    const OWNER_NAME = process.env.OWNER_NAME;
    const OWNER_PASSWORD = process.env.OWNER_PASSWORD;


    console.log("---.env variables---")
    console.log(OWNER_NAME, OWNER_PASSWORD)

    console.log("---credentials---")
    console.log(name, password)
    if (
      name !== OWNER_NAME ||
      password !== OWNER_PASSWORD
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid credentials" },
        { status: 401 }
      );
    }

    // 4. generate token
    const token = generateToken({
      role: "owner",
      name,
    });

    // 5. create response
    const res = NextResponse.json({
      success: true,
      message: "Login successful",
    });

    // 6. set cookie
    res.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return res;
  } catch (error) {
    console.error("OWNER LOGIN ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}