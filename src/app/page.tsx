// import Link from "next/link";
// import { getUser } from "@/lib/getUser";
// import { redirect } from "next/navigation";
// import { motion } from "framer-motion";
// import { ShieldCheck, User } from "lucide-react";

// export default async function Home() {
//   const user = await getUser();

//   // 🔐 Redirect if logged in
//   if (user) {
//     if (user.role === "owner") {
//       redirect("/owner/validate");
//     }

//     if (user.role === "manager") {
//       redirect("/manager/recents");
//     }
//   }

//   return (
//     <div className="flex flex-col min-h-screen">

//       <main className="flex-1 flex flex-col items-center justify-center text-center px-4">
//         {/* Logo */}
//         <img src="/logo.jpeg" className="w-24 h-24 mb-6" />

//         {/* Title */}
//         <h1 className="text-4xl md:text-5xl font-bold mb-4">
//           Khaana Library Management
//         </h1>

//         {/* Subtitle */}
//         <p className="text-gray-600 max-w-xl mb-8">
//           Manage student fee transactions efficiently with secure,
//           role-based access for owners and managers.
//         </p>

//         {/* 🔥 Separate Login Buttons */}
//         <div className="flex gap-4">
//           <Link
//             href="/owner-login"
//             className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
//           >
//             Owner Login
//           </Link>

//           <Link
//             href="/manager-login"
//             className="px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition"
//           >
//             Manager Login
//           </Link>
//         </div>
//       </main>
//     </div>
//   );
// }

import { getUser } from "@/lib/getUser";
import { redirect } from "next/navigation";
import Hero from "./components/Hero";

export default async function Home() {
  const user = await getUser();

  if (user) {
    if (user.role === "owner") redirect("/owner/validate");
    if (user.role === "manager") redirect("/manager/recents");
  }

  return <Hero />;
}