import type { ReactNode } from "react";
import "./globals.css";
import Navbar from "../components/navbar";
import Footer from "../components/footer";

export const metadata = {
  title: "Verdine | Nature Meets Geometry",
  description: "An elegant minimal motion experience inspired by nature.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-cream-50 text-emerald-900 font-serif">
        <Navbar />
        <main className="flex flex-col items-center">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
