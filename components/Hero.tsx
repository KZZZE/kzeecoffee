"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight text-gray-800">
            Rasain{" "}
            <span className="bg-gradient-to-r from-pink-300 to-rose-300 bg-clip-text text-transparent">
              Kopi
            </span>{" "}
            yang Bikin Ketagihan
          </h1>
          <p className="text-xl sm:text-2xl text-gray-600 max-w-xl">
            Kopi Arabica premium, dikirim 24/7 dengan cara yang ramah lingkungan.
            Setiap gelas itu perjalanan yang worth it banget!
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-pink-200 to-rose-200 text-gray-800 font-bold text-lg rounded-full hover:from-pink-300 hover:to-rose-300 transition-all duration-300 shadow-xl shadow-pink-200/50"
          >
            Cek Menu Dulu
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <motion.div
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative w-full h-[500px] lg:h-[600px]"
          >
            <Image
              src="https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800&h=800&fit=crop"
              alt="Premium Coffee Cup"
              fill
              className="object-contain"
              priority
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 overflow-hidden">
        <div className="absolute top-20 right-20 w-72 h-72 bg-pink-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-rose-200/30 rounded-full blur-3xl"></div>
      </div>
    </section>
  );
}

