// "use client";

// import { useEffect, useState } from "react";
// import { toast } from "sonner";

// interface Transaction {
//   _id: string;
//   studentName: string;
//   amount: number;
//   paymentDate: string;
//   paymentProof: string;
//   status: string;
//   createdBy: {
//     name: string;
//   };
// }

// export default function ValidatePage() {
//   const [transactions, setTransactions] = useState<Transaction[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [actionLoading, setActionLoading] = useState<string | null>(null);

//   // fetch pending
//   const fetchTransactions = async () => {
//     try {
//       const res = await fetch("/api/transactions?status=pending");
//       const data = await res.json();

//       if (data.success) {
//         setTransactions(data.transactions);
//       } else {
//         toast.error("Failed to fetch transactions");
//       }
//     } catch {
//       toast.error("Something went wrong");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchTransactions();
//   }, []);

//   // accept/reject
//   const updateStatus = async (id: string, status: "accepted" | "rejected") => {
//     try {
//       setActionLoading(id);

//       const res = await fetch(`/api/transactions/${id}`, {
//         method: "PATCH",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ status }),
//       });

//       const data = await res.json();

//       if (!data.success) {
//         toast.error(data.message);
//         return;
//       }

//       setTransactions((prev) => prev.filter((t) => t._id !== id));

//       toast.success(
//         status === "accepted"
//           ? "Transaction accepted"
//           : "Transaction rejected"
//       );
//     } catch {
//       toast.error("Something went wrong");
//     } finally {
//       setActionLoading(null);
//     }
//   };

//   if (loading) return <div className="p-6">Loading...</div>;

//   return (
//     <div className="p-6 max-w-4xl mx-auto">
//       <h1 className="text-2xl font-bold mb-6">Validate Transactions</h1>

//       {transactions.length === 0 && (
//         <p className="text-gray-500">No pending transactions</p>
//       )}

//       <div className="grid gap-4">
//         {transactions.map((txn) => (
//           <div key={txn._id} className="border p-4 rounded shadow-sm">
//             <p><b>Student:</b> {txn.studentName}</p>
//             <p><b>Amount:</b> ₹{txn.amount}</p>
//             <p><b>Date:</b> {new Date(txn.paymentDate).toLocaleDateString()}</p>
//             <p><b>Manager:</b> {txn.createdBy?.name}</p>

//             {txn.paymentProof && (
//               <a
//                 href={txn.paymentProof}
//                 target="_blank"
//                 className="text-blue-600 underline"
//               >
//                 View Proof
//               </a>
//             )}

//             <div className="flex gap-3 mt-3">
//               <button
//                 disabled={actionLoading === txn._id}
//                 onClick={() => updateStatus(txn._id, "accepted")}
//                 className="bg-green-600 text-white px-4 py-1 rounded disabled:opacity-50"
//               >
//                 Accept
//               </button>

//               <button
//                 disabled={actionLoading === txn._id}
//                 onClick={() => updateStatus(txn._id, "rejected")}
//                 className="bg-red-600 text-white px-4 py-1 rounded disabled:opacity-50"
//               >
//                 Reject
//               </button>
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
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, ExternalLink } from "lucide-react";

interface Transaction {
  _id: string;
  studentName: string;
  amount: number;
  paymentDate: string;
  paymentProof: string;
  createdBy: {
    name: string;
  };
}

export default function ValidatePage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const fetchTransactions = async () => {
    try {
      const res = await fetch("/api/transactions?status=pending");
      const data = await res.json();

      if (data.success) setTransactions(data.transactions);
      else toast.error("Failed to fetch");
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const updateStatus = async (id: string, status: "accepted" | "rejected") => {
    try {
      setActionLoading(id);

      const res = await fetch(`/api/transactions/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      const data = await res.json();

      if (!data.success) {
        toast.error(data.message);
        return;
      }

      // 🔥 smooth remove
      setTransactions((prev) => prev.filter((t) => t._id !== id));

      toast.success(
        status === "accepted" ? "Accepted" : "Rejected"
      );
    } catch {
      toast.error("Error");
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">

      {/* Header */}
      <h1 className="text-2xl font-semibold">Validate Transactions</h1>

      {/* Skeleton */}
      {loading && (
        <div className="space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      )}

      {/* Empty */}
      {!loading && transactions.length === 0 && (
        <div className="text-center text-gray-500 py-10">
          No pending transactions 🎉
        </div>
      )}

      {/* List */}
      <AnimatePresence>
        {!loading &&
          transactions.map((txn, i) => (
            <motion.div
              key={txn._id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ delay: i * 0.04 }}
              className="p-4 min-w-[60vw] rounded-xl border bg-white shadow-sm flex justify-between items-center"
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

                {/* Proof */}
                {txn.paymentProof && (
                  <a
                    href={txn.paymentProof}
                    target="_blank"
                    className="text-gray-600 hover:text-black"
                    title="View Proof"
                  >
                    <ExternalLink size={18} />
                  </a>
                )}

                {/* Accept */}
                <button
                  disabled={actionLoading === txn._id}
                  onClick={() => updateStatus(txn._id, "accepted")}
                  className="p-2 rounded-lg bg-green-100 text-green-600 hover:bg-green-200 transition disabled:opacity-50"
                  title="Accept"
                >
                  <Check size={18} />
                </button>

                {/* Reject */}
                <button
                  disabled={actionLoading === txn._id}
                  onClick={() => updateStatus(txn._id, "rejected")}
                  className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition disabled:opacity-50"
                  title="Reject"
                >
                  <X size={18} />
                </button>
              </div>
            </motion.div>
          ))}
      </AnimatePresence>
    </div>
  );
}

/* 🧊 Skeleton */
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
        <div className="h-8 w-8 bg-gray-200 rounded-lg" />
        <div className="h-8 w-8 bg-gray-200 rounded-lg" />
      </div>
    </div>
  );
}