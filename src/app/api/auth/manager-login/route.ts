// src/app/api/auth/manager-login/route.ts
import { connectDB } from "@/lib/db";
import Manager from "@/models/Manager";
import bcrypt from "bcryptjs";
import { generateToken } from "@/lib/jwt";
import { NextResponse } from "next/server";
export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    // 1. connect DB
    await connectDB();

    // 2. get data
    const { name, password } = await req.json();

    // 3. validate
    if (!name || !password) {
      return NextResponse.json(
        { success: false, message: "Name and password required" },
        { status: 400 }
      );
    }

    // 4. find manager
    const manager = await Manager.findOne({ name }).select(
      "name password isActive"
    );

    console.log(1)
    
    if (!manager) {
        return NextResponse.json(
            { success: false, message: "Invalid credentials" },
            { status: 401 }
        );
    }
    console.log(2)
    
    // 5. compare password
    const isMatch = await bcrypt.compare(password, manager.password);
    
    console.log(3)
    if (!isMatch) {
        return NextResponse.json(
            { success: false, message: "Invalid credentials" },
            { status: 401 }
        );
    }
    
    console.log(4)
    // 6. check active
    if (!manager.isActive) {
      return NextResponse.json(
        { success: false, message: "Account inactive" },
        { status: 403 }
      );
    }

    // 7. generate token
    const token = generateToken({
      id: manager._id,
      role: "manager",
    });

    // 8. response + cookie
    const res = NextResponse.json({
      success: true,
      message: "Login successful",
    });

    res.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 24 * 1,
      path: "/",
    });

    return res;
  } catch (error) {
    console.error("MANAGER LOGIN ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}