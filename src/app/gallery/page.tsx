import Image from "next/image";

const images = ["/leaf1.png", "/leaf2.png", "/pattern-bg.jpg"];

export default function Gallery() {
  return (
    <section className="p-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
      {images.map((src, i) => (
        <div key={i} className="overflow-hidden rounded-2xl shadow-lg">
          <Image src={src} alt="nature" width={400} height={400} className="hover:scale-105 transition-transform duration-500" />
        </div>
      ))}
    </section>
  );
}
