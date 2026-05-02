"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ShieldCheck, User } from "lucide-react";

export default function Hero() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden">
      
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-500 via-white to-purple-400" />
      <div className="absolute top-[-100px] w-[500px] h-[500px] bg-blue-100 opacity-0 blur-3xl rounded-full" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-xl"
      >
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img
            src="/logo.jpeg"
            className="w-40 h-40 rounded-full object-cover shadow-lg border-4 border-white"
          />
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
          Khaana Library
        </h1>

        {/* Subtitle */}
        <p className="text-gray-600 text-lg mb-8 leading-relaxed">
          Smartly manage student fee transactions with a secure,
          role-based system.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/owner-login">
            <button className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl shadow-md hover:bg-blue-700 transition hover:scale-105">
              <ShieldCheck size={18} />
              Owner Login
            </button>
          </Link>

          <Link href="/manager-login">
            <button className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-xl shadow-md hover:bg-black transition hover:scale-105">
              <User size={18} />
              Manager Login
            </button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}