import Link from "next/link";

export default function BrandStory() {
  return (
    <section className="py-20 md:py-28 px-4 bg-gray-50/50">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-sm font-sans tracking-[0.2em] uppercase text-gray-400 mb-6">
          Our Story
        </h2>
        <p className="text-xl md:text-2xl font-serif text-gray-800 leading-relaxed">
          I&apos;ve always believed that true style isn&apos;t about wearing more—it&apos;s about wearing better.
        </p>
        <p className="mt-6 text-base text-gray-500 leading-relaxed max-w-2xl mx-auto">
          Lenore Capsule was created for people who appreciate timeless design, refined quality, and effortless style. Every piece is chosen to work together, allowing you to build a wardrobe that&apos;s intentional, versatile, and made to last.
        </p>
        <Link
          href="/about"
          className="inline-block mt-8 text-sm tracking-wide border-b border-black pb-0.5 hover:text-gray-500 hover:border-gray-500 transition-colors"
        >
          Read More
        </Link>
      </div>
    </section>
  );
}
