// src/app/api/owner/managers/[id]/route.ts
import { requireOwner } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import Manager from "@/models/Manager";
import { NextResponse } from "next/server";

export async function PATCH(req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const auth = await requireOwner();
    if ("error" in auth) return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });

    await connectDB();

    const { password, isActive } = await req.json();

    // 🔥 FIX: await params
    const { id } = await context.params;

    const manager = await Manager.findById(id);
    if (!manager) {
      return NextResponse.json({ success: false, message: "Not found" }, { status: 404 });
    }

    if (typeof isActive === "boolean") manager.isActive = isActive;
    if (password) manager.password = password;

    await manager.save();

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}