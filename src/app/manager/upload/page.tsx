// // src/app/manager/upload/page.tsx
// "use client";
// import { useState } from "react";
// import { toast } from "sonner";

// export default function UploadTransactionPage() {
//   const [studentName, setStudentName] = useState("");
//   const [amount, setAmount] = useState("");
//   const [paymentDate, setPaymentDate] = useState("");
//   const [file, setFile] = useState<File | null>(null);
//   const [preview, setPreview] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);

//   // 📸 handle file change
//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const selected = e.target.files?.[0];

//     if (!selected) return;

//     // basic validation
//     if (!selected.type.startsWith("image/")) {
//       toast.error("Only image files allowed");
//       return;
//     }

//     setFile(selected);
//     setPreview(URL.createObjectURL(selected));
//   };

//   // 🚀 submit form
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!studentName || !amount) {
//       return toast.error("Student name and amount required");
//     }

//     try {
//       setLoading(true);

//       const formData = new FormData();

//       formData.append("studentName", studentName);
//       formData.append("amount", amount);

//       if (paymentDate) {
//         formData.append("date", paymentDate);
//       }

//       if (file) {
//         formData.append("paymentProof", file);
//       }

//       const id = toast.loading("Uploading transaction...");

//       const res = await fetch("/api/transactions", {
//         method: "POST",
//         body: formData,
//       });

//       const data = await res.json();

//       if (!data.success) {
//         toast.error(data.message || "Failed", { id });
//         return;
//       }

//       // ✅ reset form
//       setStudentName("");
//       setAmount("");
//       setPaymentDate("");
//       setFile(null);
//       setPreview(null);

//       toast.success("Transaction uploaded", { id });
//     } catch (error) {
//       console.error(error);
//       toast.error("Something went wrong");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white p-8 rounded-xl shadow w-full max-w-md flex flex-col gap-4"
//       >
//         <h2 className="text-2xl font-bold text-center">
//           Upload Transaction
//         </h2>

//         {/* Student Name */}
//         <input
//           type="text"
//           placeholder="Student Name"
//           value={studentName}
//           onChange={(e) => setStudentName(e.target.value)}
//           className="border p-2 rounded"
//         />

//         {/* Amount */}
//         <input
//           type="number"
//           placeholder="Amount"
//           value={amount}
//           onChange={(e) => setAmount(e.target.value)}
//           className="border p-2 rounded"
//         />

//         {/* Payment Date */}
//         <input
//           type="date"
//           value={paymentDate}
//           onChange={(e) => setPaymentDate(e.target.value)}
//           className="border p-2 rounded"
//         />

//         {/* File Upload */}
//         <input
//           type="file"
//           accept="image/*"
//           onChange={handleFileChange}
//           className="border p-2 rounded"
//         />

//         {/* Preview */}
//         {preview && (
//           <img
//             src={preview}
//             alt="preview"
//             className="w-full h-40 object-cover rounded"
//           />
//         )}

//         {/* Submit */}
//         <button
//           disabled={loading}
//           className="bg-blue-600 text-white py-2 rounded disabled:opacity-50"
//         >
//           {loading ? "Uploading..." : "Submit"}
//         </button>
//       </form>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { UploadCloud, Image as ImageIcon } from "lucide-react";

export default function UploadTransactionPage() {
  const [studentName, setStudentName] = useState("");
  const [amount, setAmount] = useState("");
  const [paymentDate, setPaymentDate] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;

    if (!selected.type.startsWith("image/")) {
      toast.error("Only image files allowed");
      return;
    }

    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!studentName || !amount) {
      return toast.error("Student name and amount required");
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("studentName", studentName);
      formData.append("amount", amount);

      if (paymentDate) formData.append("date", paymentDate);
      if (file) formData.append("paymentProof", file);

      const id = toast.loading("Uploading...");

      const res = await fetch("/api/transactions", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!data.success) {
        toast.error(data.message || "Failed", { id });
        return;
      }

      // reset
      setStudentName("");
      setAmount("");
      setPaymentDate("");
      setFile(null);
      setPreview(null);

      toast.success("Uploaded successfully", { id });
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gray-50">
      <motion.form
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleSubmit}
        className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-6 space-y-5"
      >
        {/* Title */}
        <div className="text-center space-y-1">
          <h2 className="text-2xl font-semibold">Upload Transaction</h2>
          <p className="text-sm text-gray-500">
            Add student payment details
          </p>
        </div>

        {/* Inputs */}
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Student Name"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            className="w-full border rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full border rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <input
            type="date"
            value={paymentDate}
            onChange={(e) => setPaymentDate(e.target.value)}
            className="w-full border rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Upload Box */}
        <label className="block">
          <div className="border-2 border-dashed rounded-xl p-5 text-center cursor-pointer hover:bg-gray-50 transition">
            {!preview ? (
              <div className="flex flex-col items-center gap-2 text-gray-500">
                <UploadCloud size={28} />
                <p className="text-sm">Click to upload payment proof</p>
                <span className="text-xs text-gray-400">
                  (optional)
                </span>
              </div>
            ) : (
              <div className="relative">
                <img
                  src={preview}
                  className="w-full h-40 object-cover rounded-lg"
                />
                <div className="absolute top-2 right-2 bg-white p-1 rounded shadow">
                  <ImageIcon size={16} />
                </div>
              </div>
            )}
          </div>

          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            hidden
          />
        </label>

        {/* Submit */}
        <button
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2.5 rounded-xl font-medium hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? "Uploading..." : "Submit Transaction"}
        </button>
      </motion.form>
    </div>
  );
}