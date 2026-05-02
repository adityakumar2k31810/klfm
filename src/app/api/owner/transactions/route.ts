// src/app/api/owner/transactions/route.ts
import { connectDB } from "@/lib/db";
import Transaction from "@/models/Transaction";
import { requireOwner } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const auth = await requireOwner();
    if ("error" in auth) return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });

    await connectDB();

    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status"); // optional
    const month = Number(searchParams.get("month"));
    const year = Number(searchParams.get("year"));

    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 1);

    let filter: any = {
      paymentDate: { $gte: start, $lt: end },
    };

    if (status && status !== "all") {
      filter.status = status;
    }

    const txns = await Transaction.find(filter)
      .populate("createdBy", "name")
      .sort({ paymentDate: -1 });

    return NextResponse.json({ success: true, txns });
  } catch {
    return NextResponse.json({ success: false }, { status: 500 });
  }
}