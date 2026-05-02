// src/app/api/transactions/[id]/delete/route.ts
import { connectDB } from "@/lib/db";
import Transaction from "@/models/Transaction";
import { requireOwner } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await requireOwner();
    if ("error" in auth) return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });

    await connectDB();

    const { id } = await params;

    const txn = await Transaction.findById(id);

    if (!txn) {
      return NextResponse.json({ success: false }, { status: 404 });
    }

    if (txn.status !== "rejected") {
      return NextResponse.json(
        { success: false, message: "Only rejected can be deleted" },
        { status: 400 }
      );
    }

    await txn.deleteOne();

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ success: false }, { status: 500 });
  }
}