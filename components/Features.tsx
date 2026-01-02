"use client";

import { motion } from "framer-motion";
import { Coffee, Truck, Leaf } from "lucide-react";

const features = [
  {
    icon: Coffee,
    title: "Arabica Premium",
    description: "Dari daerah kopi terbaik, biji Arabica 100% kita bikin rasa dan aroma yang nggak ada duanya. Beneran mantap!",
    gradient: "from-pink-100 to-pink-50",
    iconColor: "text-pink-300",
  },
  {
    icon: Truck,
    title: "Kirim 24/7",
    description: "Pengen kopi kapan aja? Kita siap kirim 24 jam nonstop. Mau tengah malam juga oke, yang penting kamu happy!",
    gradient: "from-rose-100 to-rose-50",
    iconColor: "text-rose-300",
  },
  {
    icon: Leaf,
    title: "Ramah Lingkungan",
    description: "Kita peduli sama bumi. Kemasan dan cara kita bikin kopi nggak ngerusak lingkungan. Go green, guys!",
    gradient: "from-pink-100 to-rose-100",
    iconColor: "text-pink-300",
  },
];

export default function Features() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl font-bold text-center mb-16 text-gray-800"
        >
          Kenapa Pilih{" "}
          <span className="bg-gradient-to-r from-pink-300 to-rose-300 bg-clip-text text-transparent">
            Kze Coffe
          </span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className={`relative p-8 rounded-3xl bg-gradient-to-br ${feature.gradient} border border-pink-200/50 backdrop-blur-sm hover:border-pink-300/70 transition-all duration-300`}
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className={`p-4 rounded-2xl bg-white/60 ${feature.iconColor}`}>
                    <Icon className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

