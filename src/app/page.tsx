"use client";
import Hero from "../components/hero";
import PatternScroll from "../components/patternscroll";

export default function Home() {
  return (
    <section className="w-full overflow-hidden">
      <Hero />
      <PatternScroll />
    </section>
  );
}
