import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full border-t border-gray-100 bg-gray-50/50" id="contact">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-gray-600">
        <div>
          <h4 className="text-black font-semibold tracking-wide mb-3">Lenore Capsule</h4>
          <p className="leading-relaxed">
            Timeless essentials designed for the minimalist wardrobe.
          </p>
        </div>

        <div>
          <h4 className="text-black font-semibold tracking-wide mb-3">Quick Links</h4>
          <div className="space-y-2">
            <Link href="/" className="block hover:text-black transition-colors">
              Home
            </Link>
            <Link href="/#collection" className="block hover:text-black transition-colors">
              Shop
            </Link>
            <Link href="/about" className="block hover:text-black transition-colors">
              About
            </Link>
            <Link href="/cart" className="block hover:text-black transition-colors">
              Cart
            </Link>
          </div>
        </div>

        <div>
          <h4 className="text-black font-semibold tracking-wide mb-3">Follow Us</h4>
          <div className="space-y-2">
            <a href="#" className="block hover:text-black transition-colors">
              Instagram
            </a>
            <a href="#" className="block hover:text-black transition-colors">
              Telegram
            </a>
            <a href="#" className="block hover:text-black transition-colors">
              Pinterest
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-6 text-xs text-gray-400 flex flex-col md:flex-row justify-between items-center gap-2">
          <p>&copy; {new Date().getFullYear()} Lenore Capsule. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
