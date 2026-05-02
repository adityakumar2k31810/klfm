// "use client";

// import { useEffect, useState } from "react";
// import { toast } from "sonner";

// export default function RecentsPage() {
//   const [txns, setTxns] = useState<any[]>([]);
//   const [status, setStatus] = useState("all");

//   const [month, setMonth] = useState(new Date().getMonth() + 1);
//   const [year, setYear] = useState(new Date().getFullYear());

//   const fetchTxns = async () => {
//     const res = await fetch(
//       `/api/owner/transactions?status=${status}&month=${month}&year=${year}`
//     );

//     const data = await res.json();

//     if (data.success) setTxns(data.txns);
//     else toast.error("Failed to fetch");
//   };

//   useEffect(() => {
//     fetchTxns();
//   }, [status, month, year]);

//   // 🔥 update status
//   const updateStatus = async (id: string, newStatus: string) => {
//     const res = await fetch(`/api/transactions/${id}`, {
//       method: "PATCH",
//       body: JSON.stringify({ status: newStatus }),
//       headers: { "Content-Type": "application/json" },
//     });

//     const data = await res.json();

//     if (data.success) {
//       toast.success("Updated");
//       fetchTxns();
//     } else {
//       toast.error("Failed");
//     }
//   };

//   // 🔥 delete
//   const deleteTxn = async (id: string) => {
//     if (!confirm("Delete this transaction?")) return;

//     const res = await fetch(`/api/transactions/${id}/delete`, {
//       method: "DELETE",
//     });

//     const data = await res.json();

//     if (data.success) {
//       toast.success("Deleted");
//       fetchTxns();
//     } else {
//       toast.error("Failed");
//     }
//   };

//   // 🔥 export CSV
//   const exportCSV = () => {
//     const accepted = txns.filter((t) => t.status === "accepted");

//     const rows = accepted.map((t) => [
//       t.studentName,
//       t.amount,
//       new Date(t.paymentDate).toLocaleDateString(),
//     ]);

//     const csv =
//       ["Name,Amount,Date", ...rows.map((r) => r.join(","))].join("\n");

//     const blob = new Blob([csv], { type: "text/csv" });
//     const url = URL.createObjectURL(blob);

//     const a = document.createElement("a");
//     a.href = url;
//     a.download = "transactions.csv";
//     a.click();
//   };

//   return (
//     <div className="p-6 space-y-6">
//       <h1 className="text-2xl font-bold">Monthly Transactions</h1>

//       {/* Controls */}
//       <div className="flex gap-3 flex-wrap">
//         <select value={status} onChange={(e) => setStatus(e.target.value)}>
//           {["all", "pending", "accepted", "rejected"].map((s) => (
//             <option key={s}>{s}</option>
//           ))}
//         </select>

//         <select value={month} onChange={(e) => setMonth(Number(e.target.value))}>
//           {Array.from({ length: 12 }, (_, i) => (
//             <option key={i + 1} value={i + 1}>
//               Month {i + 1}
//             </option>
//           ))}
//         </select>

//         <select value={year} onChange={(e) => setYear(Number(e.target.value))}>
//           {[2025, 2026].map((y) => (
//             <option key={y}>{y}</option>
//           ))}
//         </select>

//         <button onClick={exportCSV} className="bg-green-600 text-white px-4 py-1 rounded">
//           Export Accepted CSV
//         </button>
//       </div>

//       {/* List */}
//       <div className="space-y-3">
//         {txns.map((t) => (
//           <div
//             key={t._id}
//             className="border p-3 rounded flex justify-between items-center"
//           >
//             <div>
//               <p>{t.studentName}</p>
//               <p className="text-sm text-gray-500">
//                 {new Date(t.paymentDate).toLocaleDateString()}
//               </p>
//               <p className="text-xs">{t.createdBy?.name}</p>
//             </div>

//             <div className="flex gap-2 items-center">
//               <span>₹{t.amount}</span>

//               {/* actions */}
//               {t.status === "accepted" && (
//                 <button
//                   onClick={() => updateStatus(t._id, "rejected")}
//                   className="text-red-600"
//                 >
//                   Reject
//                 </button>
//               )}

//               {t.status === "rejected" && (
//                 <>
//                   <button
//                     onClick={() => updateStatus(t._id, "accepted")}
//                     className="text-green-600"
//                   >
//                     Accept
//                   </button>

//                   <button
//                     onClick={() => deleteTxn(t._id)}
//                     className="text-red-700"
//                   >
//                     Delete
//                   </button>
//                 </>
//               )}
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import {
  Check,
  X,
  Trash2,
  Download,
  ExternalLink,
} from "lucide-react";

export default function RecentsPage() {
  const [txns, setTxns] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("all");

  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());

  const [deleteId, setDeleteId] = useState<string | null>(null);

  const months = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];

  const fetchTxns = async () => {
    setLoading(true);
    const res = await fetch(
      `/api/owner/transactions?status=${status}&month=${month}&year=${year}`
    );
    const data = await res.json();

    if (data.success) setTxns(data.txns);
    else toast.error("Failed to fetch");

    setLoading(false);
  };

  useEffect(() => {
    fetchTxns();
  }, [status, month, year]);

  const updateStatus = async (id: string, newStatus: string) => {
    const res = await fetch(`/api/transactions/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ status: newStatus }),
      headers: { "Content-Type": "application/json" },
    });

    const data = await res.json();

    if (data.success) {
      toast.success("Updated");
      fetchTxns();
    } else {
      toast.error("Failed");
    }
  };

  const deleteTxn = async () => {
    if (!deleteId) return;

    const res = await fetch(`/api/transactions/${deleteId}/delete`, {
      method: "DELETE",
    });

    const data = await res.json();

    if (data.success) {
      toast.success("Deleted");
      setDeleteId(null);
      fetchTxns();
    } else {
      toast.error("Failed");
    }
  };

  const exportCSV = () => {
    const accepted = txns.filter((t) => t.status === "accepted");

    const rows = accepted.map((t) => [
      t.studentName,
      t.amount,
      new Date(t.paymentDate).toLocaleDateString(),
    ]);

    const csv =
      ["Name,Amount,Date", ...rows.map((r) => r.join(","))].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.csv";
    a.click();
  };



  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center flex-wrap gap-3">
        <h1 className="text-2xl font-semibold">Monthly Transactions</h1>

        <button
          onClick={exportCSV}
          className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700 transition"
        >
          <Download size={16} />
          Export
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-3 flex-wrap items-center">
        {/* Status */}
        <div className="flex bg-gray-100 p-1 rounded-xl">
          {["all", "pending", "accepted", "rejected"].map((s) => (
            <button
              key={s}
              onClick={() => setStatus(s)}
              className={`px-4 py-1.5 rounded-lg capitalize transition ${
                status === s
                  ? "bg-white shadow text-black"
                  : "text-gray-500"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Month */}
        <select
  value={month}
  onChange={(e) => setMonth(Number(e.target.value))}
  className="border px-3 py-1.5 rounded-lg"
>
          {months.map((m, i) => (
    <option key={i} value={i + 1}>
      {m}
    </option>
  ))}

        </select>

        {/* Year */}
        <select
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
          className="border px-3 py-1.5 rounded-lg"
        >
          {[2025, 2026].map((y) => (
            <option key={y}>{y}</option>
          ))}
        </select>
      </div>

      {/* Skeleton */}
      {loading && (
        <div className="space-y-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      )}

      {/* Empty */}
      {!loading && txns.length === 0 && (
        <div className="text-center text-gray-500 py-10">
          No transactions found
        </div>
      )}

      {/* List */}
      <div className="space-y-3">
        {!loading &&
          txns.map((t, i) => (
            <motion.div
              key={t._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="p-4 rounded-xl border bg-white shadow-sm flex justify-between items-center"
            >
              {/* Left */}
              <div className="space-y-1">
                <p className="font-medium">{t.studentName}</p>
                <p className="text-sm text-gray-500">
                  {new Date(t.paymentDate).toLocaleDateString()}
                </p>
                <p className="text-xs text-gray-400">
                  by {t.createdBy?.name}
                </p>
              </div>

              {/* Right */}
                {t.paymentProof && (
                  <a href={t.paymentProof} target="_blank">
                    <ExternalLink size={16} />
                  </a>
                )}
                
              <div className="flex items-center gap-2">
  <span className="font-semibold text-sm">₹ {t.amount}</span>
  <StatusBadge status={t.status} />

                {/* Actions */}
                {t.status === "accepted" && (
                  <button
                    onClick={() => updateStatus(t._id, "rejected")}
                    className="p-2 rounded bg-red-100 text-red-600"
                  >
                    <X size={16} />
                  </button>
                )}

                {t.status === "rejected" && (
                  <>
                    <button
                      onClick={() => updateStatus(t._id, "accepted")}
                      className="p-2 rounded bg-green-100 text-green-600"
                    >
                      <Check size={16} />
                    </button>

                    <button
                      onClick={() => setDeleteId(t._id)}
                      className="p-2 rounded bg-red-200 text-red-700"
                    >
                      <Trash2 size={16} />
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          ))}
      </div>

      {/* 🔥 Delete Modal */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl shadow-lg space-y-4 w-80">
            <h2 className="font-semibold text-lg">Delete Transaction?</h2>
            <p className="text-sm text-gray-500">
              This action cannot be undone.
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="px-3 py-1 rounded border"
              >
                Cancel
              </button>

              <button
                onClick={deleteTxn}
                className="px-3 py-1 rounded bg-red-600 text-white"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* Skeleton */
function SkeletonCard() {
  return (
    <div className="p-4 rounded-xl border bg-white shadow-sm flex justify-between items-center animate-pulse">
      <div className="space-y-2 w-1/2">
        <div className="h-4 bg-gray-200 rounded w-2/3" />
        <div className="h-3 bg-gray-200 rounded w-1/3" />
      </div>
      <div className="flex gap-3">
        <div className="h-4 w-10 bg-gray-200 rounded" />
        <div className="h-8 w-8 bg-gray-200 rounded" />
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles = {
    accepted: "bg-green-100 text-green-700",
    rejected: "bg-red-100 text-red-700",
    pending: "bg-yellow-100 text-yellow-700",
  };

  return (
    <span
      className={`px-2 py-1 text-xs rounded-full capitalize ${
        styles[status as keyof typeof styles]
      }`}
    >
      {status}
    </span>
  );
}