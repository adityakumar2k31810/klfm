// "use client";

// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import {
//   LayoutDashboard,
//   CheckCircle,
//   BarChart3,
//   Settings,
//   PlusCircle,
//   LogOut,
// } from "lucide-react";
// import { toast } from "sonner";

// export default function Navbar({ role }: { role: string | null }) {
//   const router = useRouter();

//   const logout = async () => {
//     const res = await fetch("/api/auth/logout", {
//       method: "POST",
//     });

//     const data = await res.json();

//     if (data.success) {
//       toast.success("Logged out");
//       router.push("/");
//       router.refresh();
//     } else {
//       toast.error("Logout failed");
//     }
//   };

//   return (
//     <nav className="flex items-center justify-between px-6 py-3 border-b bg-white">
//       {/* Logo */}
//       <Link href="/" className="flex items-center gap-2 font-semibold">
//         <img src="/logo.jpeg" className="w-8 h-8" />
//         Khaana Library
//       </Link>

//       {/* Links */}
//       <div className="flex items-center gap-6">
//         {/* OWNER NAV */}
//         {role === "owner" && (
//           <>
//             <NavItem href="/owner/validate" icon={<CheckCircle />} label="Validate" />
//             <NavItem href="/owner/recents" icon={<LayoutDashboard />} label="Recents" />
//             <NavItem href="/owner/analytics" icon={<BarChart3 />} label="Analytics" />
//             <NavItem href="/owner/settings" icon={<Settings />} label="Settings" />
//           </>
//         )}

//         {/* MANAGER NAV */}
//         {role === "manager" && (
//           <>
//             <NavItem href="/manager/recents" icon={<LayoutDashboard />} label="Recents" />
//             <NavItem href="/manager/upload" icon={<PlusCircle />} label="Upload" />
//           </>
//         )}

//         {/* Logout */}
//         {role && (
//           <button
//             onClick={logout}
//             className="flex items-center gap-1 text-red-600 hover:underline"
//           >
//             <LogOut size={18} />
//             Logout
//           </button>
//         )}
//       </div>
//     </nav>
//   );
// }

// function NavItem({
//   href,
//   icon,
//   label,
// }: {
//   href: string;
//   icon: React.ReactNode;
//   label: string;
// }) {
//   return (
//     <Link
//       href={href}
//       className="flex items-center gap-1 text-gray-700 hover:text-black"
//     >
//       {icon}
//       <span>{label}</span>
//     </Link>
//   );
// }


"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CheckCircle,
  BarChart3,
  Settings,
  PlusCircle,
  LogOut,
} from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

export default function Navbar({ role }: { role: string | null }) {
  const router = useRouter();
  const pathname = usePathname();

  const logout = async () => {
    const res = await fetch("/api/auth/logout", { method: "POST" });
    const data = await res.json();

    if (data.success) {
      toast.success("Logged out");
      router.push("/");
      router.refresh();
    } else {
      toast.error("Logout failed");
    }
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/70 border-b px-6 py-3 flex items-center justify-between">
      
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2">
        <img
          src="/logo.jpeg"
          className="w-9 h-9 rounded-full object-cover shadow-md"
        />
      </Link>

      {/* Nav Icons */}
      <div className="flex items-center gap-3">

        {/* OWNER */}
        {role === "owner" && (
          <>
            <NavIcon href="/owner/validate" icon={<CheckCircle />} active={pathname} label="Validate" />
            <NavIcon href="/owner/recents" icon={<LayoutDashboard />} active={pathname} label="Recents" />
            <NavIcon href="/owner/analytics" icon={<BarChart3 />} active={pathname} label="Analytics" />
            <NavIcon href="/owner/settings" icon={<Settings />} active={pathname} label="Settings" />
          </>
        )}

        {/* MANAGER */}
        {role === "manager" && (
          <>
            <NavIcon href="/manager/recents" icon={<LayoutDashboard />} active={pathname} label="Recents" />
            <NavIcon href="/manager/upload" icon={<PlusCircle />} active={pathname} label="Upload" />
          </>
        )}

        {/* Divider */}
        {role && <div className="w-px h-6 bg-gray-300 mx-2" />}

        {/* Logout */}
        {role && (
          <button
            onClick={logout}
            className="p-2 rounded-lg hover:bg-red-100 transition"
            title="Logout"
          >
            <LogOut className="text-red-600" size={20} />
          </button>
        )}
      </div>
    </nav>
  );
}

function NavIcon({
  href,
  icon,
  active,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  active: string;
  label: string;
}) {
  const isActive = active === href;

  return (
    <Link href={href}>
      <motion.div
        whileHover={{ scale: 1.1 }}
        className={`p-2 rounded-lg transition ${
          isActive
            ? "bg-blue-100 text-blue-600"
            : "text-gray-600 hover:bg-gray-100"
        }`}
        title={label} // 🔥 tooltip
      >
        {icon}
      </motion.div>
    </Link>
  );
}