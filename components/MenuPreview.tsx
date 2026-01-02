"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const menuItems = [
  {
    name: "Espresso Pink",
    price: "Rp 89.000",
    description: "Espresso yang kaya rasa dengan crema yang bikin nagih",
    image: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400&h=400&fit=crop",
  },
  {
    name: "Cappuccino Mantap",
    price: "Rp 99.000",
    description: "Susu steamed yang pas banget sama espresso premium",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=400&fit=crop",
  },
  {
    name: "Mocha Juara",
    price: "Rp 109.000",
    description: "Kopi dicampur cokelat plus whipped cream yang bikin ketagihan",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=400&fit=crop",
  },
];

export default function MenuPreview() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-pink-50/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-gray-800">
            Minuman{" "}
            <span className="bg-gradient-to-r from-pink-300 to-rose-300 bg-clip-text text-transparent">
              Andalan
            </span>
          </h2>
          <p className="text-gray-600 text-lg">Coba yang paling laris dan favorit banyak orang</p>
        </motion.div>

        <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide">
          {menuItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="flex-shrink-0 w-80 bg-white rounded-3xl overflow-hidden border border-pink-200/50 hover:border-pink-300/70 transition-all duration-300 shadow-lg shadow-pink-100/50"
            >
              <div className="relative w-full h-64">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-bold text-gray-800">{item.name}</h3>
                  <span className="text-xl font-bold text-pink-300">{item.price}</span>
                </div>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-pink-200 to-rose-200 text-gray-800 font-semibold rounded-full hover:from-pink-300 hover:to-rose-300 transition-all duration-300"
                >
                  Pesen Sekarang <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

