import products from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function FeaturedCollection() {
  return (
    <section className="mt-24 px-4 md:px-8 pb-16" id="collection">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 md:mb-16 text-center">
          <h2 className="text-sm font-sans tracking-[0.2em] uppercase text-gray-400">
            Featured Collection
          </h2>
          <p className="mt-3 text-lg text-gray-500 font-sans">
            Carefully curated for the modern wardrobe
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              price={product.price}
              image={product.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
