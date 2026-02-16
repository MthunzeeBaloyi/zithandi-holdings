"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="py-32 text-center">
      <div className="max-w-4xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold mb-6"
        >
          Building Communities. Creating Legacy.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-neutral-400 text-lg mb-8"
        >
          A diversified South African holding company operating across
          technology, property, logistics, financial services, and agriculture.
        </motion.p>

        <motion.a
          href="#divisions"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-gold text-black px-6 py-3 rounded-md font-medium hover:bg-gold-dark transition"
        >
          Explore Our Divisions
        </motion.a>
      </div>
    </section>
  );
}