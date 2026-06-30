import Image from "next/image";
import Link from "next/link";
import products from "@/data/products";
import AddToCartButton from "./AddToCartButton";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-serif mb-4">Product Not Found</h1>
        <Link href="/" className="text-sm underline">
          Return to Home
        </Link>
      </div>
    );
  }

  const suggested = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  );

  return (
    <>
      <div className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        <Link
          href="/#collection"
          className="text-xs text-gray-400 hover:text-black transition-colors tracking-wide"
        >
          &larr; Back to Collection
        </Link>
      </div>

      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <div className="relative w-full aspect-[4/5] overflow-hidden bg-gray-100">
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          <div className="flex flex-col justify-center md:pl-4">
            <p className="text-xs uppercase tracking-[0.15em] text-gray-400 font-sans mb-2">
              {product.category}
            </p>
            <h1 className="text-2xl md:text-3xl font-serif text-gray-900">
              {product.name}
            </h1>
            <p className="mt-3 text-lg text-gray-500 font-sans">
              {product.price}
            </p>
            <p className="mt-6 text-sm text-gray-600 leading-relaxed">
              {product.description}
            </p>
            <p className="mt-3 text-xs text-gray-400">
              {product.material}
            </p>
            <AddToCartButton product={product} />
          </div>
        </div>
      </section>

      {suggested.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 py-16 border-t border-gray-100">
          <h2 className="text-sm font-sans tracking-[0.2em] uppercase text-gray-400 mb-8 text-center">
            Complete the Look
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {suggested.map((s) => (
              <Link key={s.id} href={`/product/${s.id}`} className="group block">
                <div className="relative w-full aspect-[4/5] overflow-hidden bg-gray-100">
                  <Image
                    src={s.image}
                    alt={s.name}
                    fill
                    className="object-cover group-hover:scale-105 transition duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="mt-3 space-y-1">
                  <h3 className="text-sm">{s.name}</h3>
                  <p className="text-sm text-gray-500">{s.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
