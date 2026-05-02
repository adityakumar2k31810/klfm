// src/app/api/analytics/route.ts
import { connectDB } from "@/lib/db";
import Transaction from "@/models/Transaction";
import { requireOwner } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const auth = await requireOwner();
    if ("error" in auth) return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });

    await connectDB();

    const now = new Date();

    const startOfDay = new Date(now.setHours(0, 0, 0, 0));
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfYear = new Date(now.getFullYear(), 0, 1);

    // 🔥 SINGLE aggregation pipeline
    const data = await Transaction.aggregate([
      {
        $match: { status: "accepted" },
      },
      {
        $facet: {
          // 🔹 totals
          totals: [
            {
              $group: {
                _id: null,
                totalTransactions: { $sum: 1 },
                totalRevenue: { $sum: "$amount" },
              },
            },
          ],

          // 🔹 today
          today: [
            { $match: { paymentDate: { $gte: startOfDay } } },
            {
              $group: {
                _id: null,
                transactions: { $sum: 1 },
                revenue: { $sum: "$amount" },
              },
            },
          ],

          // 🔹 month
          month: [
            { $match: { paymentDate: { $gte: startOfMonth } } },
            {
              $group: {
                _id: null,
                transactions: { $sum: 1 },
                revenue: { $sum: "$amount" },
              },
            },
          ],

          // 🔹 year
          year: [
            { $match: { paymentDate: { $gte: startOfYear } } },
            {
              $group: {
                _id: null,
                transactions: { $sum: 1 },
                revenue: { $sum: "$amount" },
              },
            },
          ],

          // 🔹 daily revenue trend
          revenueTrend: [
            {
              $group: {
                _id: {
                  $dateToString: {
                    format: "%Y-%m-%d",
                    date: "$paymentDate",
                  },
                },
                revenue: { $sum: "$amount" },
                count: { $sum: 1 },
              },
            },
            { $sort: { _id: 1 } },
          ],
        },
      },
    ]);

    const result = data[0];

    return NextResponse.json({
      success: true,

      total: result.totals[0] || {},
      today: result.today[0] || {},
      month: result.month[0] || {},
      year: result.year[0] || {},

      trend: result.revenueTrend.map((d: any) => ({
        date: d._id,
        revenue: d.revenue,
        count: d.count,
      })),
    });
  } catch (error) {
    console.error("ANALYTICS ERROR:", error);

    return NextResponse.json(
      { success: false },
      { status: 500 }
    );
  }
}