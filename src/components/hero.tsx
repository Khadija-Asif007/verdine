"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative flex flex-col justify-center items-center text-center h-[80vh] bg-[url('/pattern-bg.jpg')] bg-cover bg-center">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-6xl font-bold text-emerald-100 drop-shadow-lg"
      >
        Verdine
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-4 text-xl text-emerald-200"
      >
        Nature meets Geometry — in Motion.
      </motion.p>
    </section>
  );
}
