import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full h-[95vh]">
      <Image
        src="/images/hero.jpg"
        alt="Lenore Capsule — Timeless fashion"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/10" />
      <div className="relative z-10 flex items-center h-full">
        <div className="max-w-6xl mx-auto px-4 w-full">
          <div className="max-w-xl text-center md:text-left">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif tracking-tight leading-tight text-white">
              Lenore Capsule
            </h1>
            <p className="mt-4 md:mt-6 text-sm md:text-lg text-white/80 font-sans">
              A curated collection of timeless pieces designed for simplicity.
            </p>
            <Link
              href="/#collection"
              className="inline-block mt-6 md:mt-8 px-6 py-3 border border-white text-white text-sm tracking-wide hover:bg-white hover:text-black transition-colors"
            >
              Shop Collection
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
