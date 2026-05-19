// src/app/api/transactions/route.ts
import { connectDB } from "@/lib/db";
import Transaction from "@/models/Transaction";
import "@/models/Manager";
import { requireAuth, requireManager } from "@/lib/auth";
import { NextResponse } from "next/server";
import { uploadOnCloudinary } from "@/lib/cloudinary";

export async function GET(req: Request) {
  try {
    // 1. auth
    const auth = await requireAuth();
    if ("error" in auth) return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });

    const user = auth.user;

    // 2. DB
    await connectDB();

    // 3. query params
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");

    let filter: any = {};

    // 4. owner → filter by status
    if (user.role === "owner" && status) {
      filter.status = status;
    }

    // manager → last 30 days
    if (user.role === "manager") {
      const last30 = new Date();
      last30.setDate(last30.getDate() - 30);

      filter.paymentDate = { $gte: last30 };
    }

    // 5. fetch
    const transactions = await Transaction.find(filter)
      .populate("createdBy", "name")
      .sort({ paymentDate: -1 })
      .select(
        "studentName amount paymentDate status paymentProof createdBy"
      );

    // 6. response
    return NextResponse.json({
      success: true,
      transactions,
    });
  } catch (error) {
    console.error("GET TXN ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}


export async function POST(req: Request) {
  try {
    // 1. auth
    const auth = await requireManager();
    if ("error" in auth) return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });

    const user = auth.user;

    // 2. connect DB
    await connectDB();

    // 3. get form data
    const formData = await req.formData();

    const studentName = formData.get("studentName") as string;
    const amount = Number(formData.get("amount"));
    const file = formData.get("paymentProof") as File | null;
    const dateInput = formData.get("date") as string | null;

    // 4. validation
    if (!studentName || !amount) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    if (amount <= 0) {
      return NextResponse.json(
        { success: false, message: "Invalid amount" },
        { status: 400 }
      );
    }

    // 5. handle date
    let paymentDate = new Date();

    if (dateInput) {
      const parsedDate = new Date(dateInput);

      if (isNaN(parsedDate.getTime())) {
        return NextResponse.json(
          { success: false, message: "Invalid date" },
          { status: 400 }
        );
      }

      paymentDate = parsedDate;
    }

    // 6. upload image (optional)
    let paymentProofUrl = "";

    if (file && file.size > 0) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const uploaded = await uploadOnCloudinary(buffer);
      paymentProofUrl = uploaded.url;
    }

    // 7. create transaction
    const transaction = await Transaction.create({
      studentName,
      amount,
      paymentProof: paymentProofUrl,
      paymentDate,
      createdBy: user.id,
    });

    // 8. response
    return NextResponse.json({
      success: true,
      transaction: {
        id: transaction._id,
        studentName: transaction.studentName,
        amount: transaction.amount,
        status: transaction.status,
        paymentDate: transaction.paymentDate,
      },
    });
  } catch (error) {
    console.error("CREATE TRANSACTION ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}