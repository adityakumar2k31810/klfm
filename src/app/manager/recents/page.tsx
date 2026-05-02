// // src/app/manager/recents/page.tsx
// "use client";

// import { useEffect, useState } from "react";
// import { toast } from "sonner";

// interface Transaction {
//   _id: string;
//   studentName: string;
//   amount: number;
//   paymentDate: string;
//   status: "pending" | "accepted" | "rejected";
//   paymentProof: string;
//   createdBy: {
//     _id: string;
//     name: string;
//   };
// }

// export default function ManagerRecentsPage() {
//   const [transactions, setTransactions] = useState<Transaction[]>([]);
//   const [loading, setLoading] = useState(true);

//   const [filter, setFilter] = useState<
//     "all" | "pending" | "accepted" | "rejected"
//   >("all");

//   // 🔹 fetch transactions
//   const fetchTransactions = async () => {
//     try {
//       const res = await fetch("/api/transactions");
//       const data = await res.json();

//       if (data.success) {
//         setTransactions(data.transactions);
//       } else {
//         toast.error("Failed to fetch transactions");
//       }
//     } catch (error) {
//       console.error(error);
//       toast.error("Something went wrong");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchTransactions();
//   }, []);

//   // 🔹 filter logic
//   const filteredTransactions =
//     filter === "all"
//       ? transactions
//       : transactions.filter((t) => t.status === filter);

//   if (loading) {
//     return <div className="p-6">Loading transactions...</div>;
//   }

//   return (
//     <div className="p-6 max-w-5xl mx-auto">
//       <h1 className="text-2xl font-bold mb-6">
//         Recent Transactions (Last 30 Days)
//       </h1>

//       {/* 🔹 Filter Buttons */}
//       <div className="flex gap-3 mb-6">
//         {["all", "pending", "accepted", "rejected"].map((f) => (
//           <button
//             key={f}
//             onClick={() =>
//               setFilter(f as "all" | "pending" | "accepted" | "rejected")
//             }
//             className={`px-4 py-1 rounded transition ${
//               filter === f
//                 ? "bg-blue-600 text-white"
//                 : "bg-gray-200 hover:bg-gray-300"
//             }`}
//           >
//             {f}
//           </button>
//         ))}
//       </div>

//       {/* 🔹 Empty State */}
//       {filteredTransactions.length === 0 && (
//         <p className="text-gray-500">No transactions found</p>
//       )}

//       {/* 🔹 List */}
//       <div className="grid gap-4">
//         {filteredTransactions.map((txn) => (
//           <div
//             key={txn._id}
//             className="border rounded-lg p-4 shadow-sm flex flex-col gap-2"
//           >
//             <p>
//               <strong>Student:</strong> {txn.studentName}
//             </p>

//             <p>
//               <strong>Amount:</strong> ₹{txn.amount}
//             </p>

//             <p>
//               <strong>Date:</strong>{" "}
//               {new Date(txn.paymentDate).toLocaleDateString()}
//             </p>

//             <p>
//               <strong>Manager:</strong> {txn.createdBy?.name}
//             </p>

//             {/* 🔹 Status Badge */}
//             <span
//               className={`w-fit px-2 py-1 text-sm rounded ${
//                 txn.status === "accepted"
//                   ? "bg-green-100 text-green-700"
//                   : txn.status === "rejected"
//                   ? "bg-red-100 text-red-700"
//                   : "bg-yellow-100 text-yellow-700"
//               }`}
//             >
//               {txn.status}
//             </span>

//             {/* 🔹 Payment Proof */}
//             {txn.paymentProof && (
//               <a
//                 href={txn.paymentProof}
//                 target="_blank"
//                 className="text-blue-600 underline"
//               >
//                 View Payment Proof
//               </a>
//             )}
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
import { ExternalLink } from "lucide-react";

interface Transaction {
  _id: string;
  studentName: string;
  amount: number;
  paymentDate: string;
  status: "pending" | "accepted" | "rejected";
  paymentProof: string;
  createdBy: {
    _id: string;
    name: string;
  };
}

export default function ManagerRecentsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  const [filter, setFilter] = useState<
    "all" | "pending" | "accepted" | "rejected"
  >("all");

  const fetchTransactions = async () => {
    try {
      const res = await fetch("/api/transactions");
      const data = await res.json();

      if (data.success) {
        setTransactions(data.transactions);
      } else {
        toast.error("Failed to fetch transactions");
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const filteredTransactions =
    filter === "all"
      ? transactions
      : transactions.filter((t) => t.status === filter);

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      
      {/* 🔥 Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">
          Recent Transactions
        </h1>
      </div>

      {/* 🔥 Filter Tabs */}
      <div className="flex gap-2 bg-gray-100 p-1 rounded-xl w-fit">
        {["all", "pending", "accepted", "rejected"].map((f) => (
          <button
            key={f}
            onClick={() =>
              setFilter(f as "all" | "pending" | "accepted" | "rejected")
            }
            className={`px-4 py-1.5 text-sm rounded-lg capitalize transition ${
              filter === f
                ? "bg-white shadow text-black"
                : "text-gray-500 hover:text-black"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* 🔥 Skeleton */}
      {loading && (
        <div className="grid gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      )}

      {/* 🔥 Empty */}
      {!loading && filteredTransactions.length === 0 && (
        <div className="text-center text-gray-500 py-10">
          No transactions found
        </div>
      )}

      {/* 🔥 List */}
      <div className="grid gap-4">
        {!loading &&
          filteredTransactions.map((txn, i) => (
            <motion.div
              key={txn._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              whileHover={{ scale: 1.01 }}
              className="p-4 rounded-xl border bg-white shadow-sm flex justify-between items-center"
            >
              {/* LEFT */}
              <div className="space-y-1">
                <p className="font-medium">{txn.studentName}</p>

                <p className="text-sm text-gray-500">
                  {new Date(txn.paymentDate).toLocaleDateString()}
                </p>

                <p className="text-xs text-gray-400">
                  by {txn.createdBy?.name}
                </p>
              </div>

              {/* RIGHT */}
              <div className="flex items-center gap-4">
                
                {/* Amount */}
                <span className="font-semibold text-sm">
                  ₹ {txn.amount}
                </span>

                {/* Status */}
                <StatusBadge status={txn.status} />

                {/* Proof */}
                {txn.paymentProof && (
                  <a
                    href={txn.paymentProof}
                    target="_blank"
                    className="text-gray-600 hover:text-black"
                  >
                    <ExternalLink size={18} />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
      </div>
    </div>
  );
}

/* 🔥 Status Badge */
function StatusBadge({ status }: { status: string }) {
  const styles = {
    accepted: "bg-green-100 text-green-700",
    rejected: "bg-red-100 text-red-700",
    pending: "bg-yellow-100 text-yellow-700",
  };

  return (
    <span
      className={`px-2 py-1 text-xs rounded-full ${
        styles[status as keyof typeof styles]
      }`}
    >
      {status}
    </span>
  );
}

/* 🔥 Skeleton */
function SkeletonCard() {
  return (
    <div className="p-4 rounded-xl border bg-white shadow-sm flex justify-between items-center animate-pulse">
      <div className="space-y-2 w-1/2">
        <div className="h-4 bg-gray-200 rounded w-2/3" />
        <div className="h-3 bg-gray-200 rounded w-1/3" />
        <div className="h-3 bg-gray-200 rounded w-1/4" />
      </div>

      <div className="flex gap-3 items-center">
        <div className="h-4 w-12 bg-gray-200 rounded" />
        <div className="h-5 w-16 bg-gray-200 rounded-full" />
        <div className="h-4 w-4 bg-gray-200 rounded" />
      </div>
    </div>
  );
}