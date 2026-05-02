import { connectDB } from "@/lib/db";
import Transaction from "@/models/Transaction";
import { requireOwner } from "@/lib/auth";
import { NextResponse } from "next/server";
import mongoose from "mongoose";

export async function POST() {
  try {
    // 🔐 only owner
    const auth = await requireOwner();
    if ("error" in auth) return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });

    await connectDB();

    const MANAGER_ID = new mongoose.Types.ObjectId(
      "69f46f356b5104080795c15f"
    );

    const AMOUNTS = [800, 600, 1000, 1200, 1300];

    const getRandomDate = () => {
      const start = new Date("2025-01-01").getTime();
      const end = new Date().getTime();

      return new Date(start + Math.random() * (end - start));
    };

    const data = [];

    for (let i = 0; i < 1000; i++) {
      data.push({
        studentName: `Student_${i + 1}`,
        amount: AMOUNTS[Math.floor(Math.random() * AMOUNTS.length)],
        paymentProof: "",
        paymentDate: getRandomDate(),
        status: "accepted",
        createdBy: MANAGER_ID,
      });
    }

    await Transaction.insertMany(data);

    return NextResponse.json({
      success: true,
      message: "1000 transactions inserted",
    });
  } catch (error) {
    console.error("SEED ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}