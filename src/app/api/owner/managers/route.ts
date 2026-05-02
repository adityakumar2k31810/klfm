// src/app/api/owner/managers/route.ts
import { connectDB } from "@/lib/db";
import Manager from "@/models/Manager";
import { requireOwner } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const auth = await requireOwner();
    if ("error" in auth) return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });

    await connectDB();

    const managers = await Manager.find()
      .select("_id name isActive")
      .sort({ createdAt: -1 });

    return NextResponse.json({ success: true, managers });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const auth = await requireOwner();
    if ("error" in auth) return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });

    await connectDB();

    const { name, password } = await req.json();

    if (!name || !password) {
      return NextResponse.json({ success: false, message: "Missing fields" }, { status: 400 });
    }

    const exists = await Manager.findOne({ name });
    if (exists) {
      return NextResponse.json({ success: false, message: "Manager exists" }, { status: 400 });
    }

    const manager = await Manager.create({ name, password });

    return NextResponse.json({ success: true, manager });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}