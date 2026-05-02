"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  ResponsiveContainer,
} from "recharts";
import { PieChart, Pie, Cell, Legend } from "recharts";
import { motion } from "framer-motion";

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export default function AnalyticsPage() {
  const [data, setData] = useState<any>(null);

  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  const COLORS = [
    "#3b82f6",
    "#22c55e",
    "#f59e0b",
    "#ef4444",
    "#8b5cf6",
    "#06b6d4",
    "#84cc16",
    "#f97316",
    "#ec4899",
    "#14b8a6",
    "#6366f1",
    "#eab308",
  ];

  const fetchAnalytics = async () => {
    try {
      const res = await fetch("/api/analytics");
      const result = await res.json();

      if (result.success) setData(result);
      else toast.error("Failed to load analytics");
    } catch {
      toast.error("Error loading analytics");
    }
  };

  // ================= FETCH =================
  useEffect(() => {
    fetchAnalytics();
  }, []);

  const trend = data?.trend || [];

  // 📈 Monthly
  const monthlyData = useMemo(() => {
    const map: any = {};

    trend.forEach((d: any) => {
      const date = new Date(d.date);
      const key = `${months[date.getMonth()]} ${date.getFullYear()}`;

      if (!map[key]) map[key] = 0;
      map[key] += d.revenue;
    });

    return Object.entries(map).map(([k, v]) => ({
      name: k,
      total: v,
    }));
  }, [trend]);

  // 📆 Yearly
  const yearlyData = useMemo(() => {
    const map: any = {};

    trend.forEach((d: any) => {
      const year = new Date(d.date).getFullYear();

      if (!map[year]) map[year] = 0;
      map[year] += d.revenue;
    });

    return Object.entries(map).map(([k, v]) => ({
      name: k,
      total: v,
    }));
  }, [trend]);

  // 📅 Daily
  const dailyData = useMemo(() => {
    return trend
      .filter((d: any) => {
        const date = new Date(d.date);
        return (
          date.getMonth() + 1 === selectedMonth &&
          date.getFullYear() === selectedYear
        );
      })
      .map((d: any) => ({
        name: new Date(d.date).getDate(),
        total: d.revenue,
      }));
  }, [trend, selectedMonth, selectedYear]);

  const pieData = useMemo(() => {
    const map: any = {};

    trend.forEach((d: any) => {
      const date = new Date(d.date);

      if (date.getFullYear() !== selectedYear) return;

      const month = date.getMonth(); // 0–11

      if (!map[month]) map[month] = 0;
      map[month] += d.revenue;
    });

    return Object.entries(map).map(([m, v]) => ({
      name: months[Number(m)],
      value: v,
    }));
  }, [trend, selectedYear]);

  if (!data) return <Skeleton />;

  return (
    <div className="p-6 space-y-8 max-w-7xl mx-auto">
      {/* HEADER */}
      <h1 className="text-2xl font-semibold">Analytics Dashboard</h1>

      {/* ================= CARDS ================= */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Today", value: data.today.revenue },
          { label: "Month", value: data.month.revenue },
          { label: "Year", value: data.year.revenue },
          { label: "Total", value: data.total.totalRevenue },
        ].map((card, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="p-4 rounded-xl bg-gradient-to-br from-white to-gray-500 shadow border"
          >
            <p className="text-sm text-gray-500">{card.label}</p>
            <h2 className="text-xl font-bold text-red-800">
              ₹ {card.value || 0}
            </h2>
          </motion.div>
        ))}
      </div>

      {/* ================= MONTHLY ================= */}
      <div className="p-5 w-[90vw] border rounded-xl bg-white shadow-sm">
        <h2 className="mb-4 font-medium">Monthly Revenue Trend</h2>

        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip formatter={(v: any) => `₹ ${v}`} />
            <Line
              type="monotone"
              dataKey="total"
              stroke="#2563eb"
              strokeWidth={3}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="p-5 border rounded-xl bg-white shadow-sm">
        <h2 className="mb-4 font-medium">
          Monthly Distribution ({selectedYear})
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              outerRadius={100}
              innerRadius={50} // 🔥 donut style (better)
              paddingAngle={3}
            >
              {pieData.map((_: any, index: number) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>

            <Tooltip formatter={(v: any) => `₹ ${v}`} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* ================= DAILY ================= */}
      <div className="p-5 border rounded-xl bg-white shadow-sm space-y-4">
        <div className="flex gap-3 flex-wrap items-center">
          <span className="text-sm text-gray-500">Daily View:</span>

          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(Number(e.target.value))}
            className="border px-3 py-1 rounded-lg"
          >
            {months.map((m, i) => (
              <option key={i} value={i + 1}>
                {m}
              </option>
            ))}
          </select>

          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(Number(e.target.value))}
            className="border px-3 py-1 rounded-lg"
          >
            {[2025, 2026].map((y) => (
              <option key={y}>{y}</option>
            ))}
          </select>
        </div>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={dailyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip formatter={(v: any) => `₹ ${v}`} />
            <Bar dataKey="total" fill="#22c55e" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* ================= YEARLY ================= */}
      <div className="p-5 border rounded-xl bg-white shadow-sm">
        <h2 className="mb-4 font-medium">Yearly Revenue</h2>

        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={yearlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip formatter={(v: any) => `₹ ${v}`} />
            <Bar dataKey="total" fill="#f59e0b" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* Skeleton */
function Skeleton() {
  return (
    <div className="p-6 space-y-6 animate-pulse">
      <div className="h-6 w-40 bg-gray-200 rounded" />

      <div className="grid grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-20 bg-gray-200 rounded-xl" />
        ))}
      </div>

      <div className="h-64 bg-gray-200 rounded-xl" />
      <div className="h-64 bg-gray-200 rounded-xl" />
    </div>
  );
}
