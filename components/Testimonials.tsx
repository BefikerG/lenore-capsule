const testimonials = [
  {
    quote: "The quality is unmatched. Every piece feels intentional and well-made.",
    author: "Sarah T.",
  },
  {
    quote: "Finally, a brand that understands true minimalism without sacrificing comfort.",
    author: "Michael K.",
  },
  {
    quote: "My Lenore pieces have become the most worn items in my closet.",
    author: "Emily R.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 md:py-24 px-4 bg-gray-50/50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-sm font-sans tracking-[0.2em] uppercase text-gray-400 mb-12 text-center">
          What Our Customers Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {testimonials.map((t, i) => (
            <div key={i} className="text-center">
              <p className="text-base text-gray-600 leading-relaxed italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <p className="mt-4 text-sm text-gray-400 font-sans tracking-wide">
                — {t.author}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
