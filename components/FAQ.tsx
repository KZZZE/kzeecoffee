"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqData = [
  {
    question: "Berapa lama waktu pengiriman kopi?",
    answer: "Kita kirim super cepat! Untuk area Jakarta, biasanya 30-60 menit udah sampai. Luar Jakarta tergantung lokasi, tapi maksimal 2-3 jam juga udah nyampe. Kita punya tim kurir yang siap 24/7, jadi kapan aja kamu pesen, kita langsung kirim!",
  },
  {
    question: "Apakah kopi bisa dikirim ke luar Jakarta?",
    answer: "Bisa banget! Kita kirim ke seluruh Indonesia. Untuk pengiriman luar Jakarta, kita pakai jasa kurir terpercaya. Ongkirnya tergantung jarak, tapi kita kasih harga yang fair kok. Cek aja di aplikasi atau website kita untuk estimasi ongkir ke daerah kamu.",
  },
  {
    question: "Biji kopi yang dipakai dari mana aja?",
    answer: "Kita pakai biji Arabica premium dari berbagai daerah kopi terbaik di Indonesia, kayak Aceh, Toraja, Kintamani, sama daerah lain yang terkenal. Semua biji kopi kita di-roast dengan teknik khusus biar rasanya maksimal. Pokoknya quality guaranteed!",
  },
  {
    question: "Bisa pesen kopi untuk acara atau event?",
    answer: "Bisa banget! Kita juga terima pesanan untuk acara, event, atau meeting kantor. Minimal pesenan 20 cup, kita kasih harga khusus. Buat acara besar juga oke, kita bisa siapin booth kopi dengan barista profesional. Langsung kontak kita aja untuk diskusi kebutuhan kamu!",
  },
  {
    question: "Apakah ada program membership atau langganan?",
    answer: "Iya, ada! Kita punya program membership yang bikin kamu dapet diskon khusus, free delivery, sama benefit lain. Ada juga paket langganan bulanan yang lebih hemat. Cocok buat kamu yang doyan kopi setiap hari. Cek detailnya di menu membership ya!",
  },
  {
    question: "Bagaimana cara pembayarannya?",
    answer: "Kita terima berbagai metode pembayaran: transfer bank, e-wallet (GoPay, OVO, DANA, LinkAja), kartu kredit/debit, sama cash on delivery (COD) untuk area tertentu. Semua aman dan terpercaya. Pembayaran langsung diproses, jadi pesenan kamu langsung masuk ke sistem kita!",
  },
];

export default function FAQ() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-gray-800">
            Pertanyaan yang{" "}
            <span className="bg-gradient-to-r from-pink-300 to-rose-300 bg-clip-text text-transparent">
              Sering Ditanya
            </span>
          </h2>
          <p className="text-gray-600 text-lg">
            Masih bingung? Cek dulu jawaban pertanyaan yang sering ditanyain
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqData.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-pink-200/50 rounded-2xl px-6 bg-pink-50/30 hover:bg-pink-50/50 transition-colors"
              >
                <AccordionTrigger className="text-left text-gray-800 font-semibold hover:text-pink-400 hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}

