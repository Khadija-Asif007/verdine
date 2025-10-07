"use client";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center w-full px-8 py-4 bg-emerald-900 text-cream-50 shadow-lg">
      {/* Logo on the left */}
      <Link href="/" className="flex items-center gap-2">
        <Image
          src="/logo.svg"
          alt="Verdine Logo"
          width={36}
          height={36}
          className="drop-shadow-md"
        />
        <span className="text-2xl font-bold tracking-wide">Verdine</span>
      </Link>

      {/* Nav links on the right */}
      <div className="flex gap-6">
        <Link href="/about">About</Link>
        <Link href="/gallery">Gallery</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </nav>
  );
}
