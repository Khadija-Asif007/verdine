"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import React from "react";

export default function PatternScroll() {
  const { scrollYProgress } = useScroll();

  // Transform values for different parallax speeds
  const yLeaf1 = useTransform(scrollYProgress, [0, 1], [0, -300]);
  const yLeaf2 = useTransform(scrollYProgress, [0, 1], [0, -450]);

  return (
    <section className="relative w-full h-[120vh] flex justify-center items-center overflow-hidden bg-transparent">
      {/* First leaf (slower parallax) */}
      <motion.div style={{ y: yLeaf1 }} className="z-10">
        <Image
          src="/leaf1.png"
          alt="Leaf 1"
          width={200}
          height={200}
          className="opacity-80 drop-shadow-lg"
        />
      </motion.div>

      {/* Second leaf (faster parallax) */}
      <motion.div
        style={{ y: yLeaf2 }}
        className="absolute bottom-10 right-10 z-0"
      >
        <Image
          src="/leaf2.png"
          alt="Leaf 2"
          width={150}
          height={150}
          className="opacity-60 drop-shadow-md"
        />
      </motion.div>
    </section>
  );
}
