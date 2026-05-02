import { connectDB } from "@/lib/db";
import Transaction from "@/models/Transaction";
import { requireOwner } from "@/lib/auth";
import { NextResponse } from "next/server";
import mongoose from "mongoose";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // 1. auth
    const auth = await requireOwner();
    if ("error" in auth) return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });

    const { id } = await params;

    // 2. validate id
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid ID" },
        { status: 400 }
      );
    }

    // 3. get new status
    const { status } = await req.json();

    if (!["accepted", "rejected"].includes(status)) {
      return NextResponse.json(
        { success: false, message: "Invalid status" },
        { status: 400 }
      );
    }

    await connectDB();

    // 4. find txn
    const txn = await Transaction.findById(id);

    if (!txn) {
      return NextResponse.json(
        { success: false, message: "Transaction not found" },
        { status: 404 }
      );
    }

    // 🔥 optional: avoid unnecessary update
    if (txn.status === status) {
      return NextResponse.json({
        success: true,
        message: "No change",
        transaction: txn,
      });
    }

    // 5. update (allow toggle)
    txn.status = status;
    await txn.save();

    return NextResponse.json({
      success: true,
      transaction: txn,
    });
  } catch (error) {
    console.error("UPDATE TXN ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}