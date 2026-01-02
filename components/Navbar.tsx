"use client";

import { motion } from "framer-motion";
import { Coffee } from "lucide-react";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/80 border-b border-pink-200/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2">
            <Coffee className="w-8 h-8 text-pink-300" />
            <span className="text-2xl font-bold text-gray-800">Kze Coffe</span>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2.5 bg-gradient-to-r from-pink-200 to-rose-200 text-gray-800 font-semibold rounded-full hover:from-pink-300 hover:to-rose-300 transition-all duration-300 shadow-lg shadow-pink-200/50"
          >
            Pesen Sekarang
          </motion.button>
        </div>
      </div>
    </motion.nav>
  );
}

