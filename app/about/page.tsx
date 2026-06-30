import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      <section className="py-20 md:py-28 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-serif text-gray-900 mb-8">
            Our Story
          </h1>
          <div className="space-y-6 text-base text-gray-500 leading-relaxed">
            <p>
              Lenore Capsule began with something deeply personal.
            </p>
            <p>
              I&apos;ve never been drawn to loud fashion or wardrobes filled with unnecessary choices. I&apos;ve always believed that true style isn&apos;t about wearing more—it&apos;s about wearing better.
            </p>
            <p>
              For me, confidence comes from simplicity. Clean silhouettes. Balanced colors. Thoughtfully chosen pieces. Clothing that speaks quietly but leaves a lasting impression.
            </p>
            <p>
              The name Lenore represents light, and that idea became the heart of this brand. I believe a person doesn&apos;t need excess to stand out. You can shine through simplicity.
            </p>
            <p>
              Lenore Capsule was created for people who appreciate timeless design, refined quality, and effortless style. Every piece is chosen to work together, allowing you to build a wardrobe that&apos;s intentional, versatile, and made to last.
            </p>
            <p>
              Because real elegance doesn&apos;t demand attention.
            </p>
            <p>
              It simply carries itself with confidence.
            </p>
          </div>
          <Link
            href="/#collection"
            className="inline-block mt-10 px-6 py-3 bg-black text-white text-sm tracking-wide hover:bg-gray-800 transition-colors"
          >
            Explore the Collection
          </Link>
        </div>
      </section>
    </>
  );
}
