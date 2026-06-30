"use client";

export default function Newsletter() {
  return (
    <section className="py-20 md:py-24 px-4">
      <div className="max-w-xl mx-auto text-center">
        <h2 className="text-sm font-sans tracking-[0.2em] uppercase text-gray-400 mb-6">
          Stay in Touch
        </h2>
        <p className="text-gray-500 mb-8 text-sm">
          Be the first to know about new arrivals and exclusive drops.
        </p>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
        >
          <input
            type="email"
            placeholder="Enter your email"
            required
            className="flex-1 px-4 py-3 border border-gray-200 text-sm outline-none focus:border-black transition-colors bg-transparent"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-black text-white text-sm tracking-wide hover:bg-gray-800 transition-colors"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
