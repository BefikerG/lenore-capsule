"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/data/products";

export default function AddToCartButton({ product }: { product: Product }) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[1] || product.sizes[0]);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  function handleAdd() {
    addItem(product, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="mt-8 space-y-4">
      <div>
        <p className="text-xs uppercase tracking-[0.15em] text-gray-400 mb-3">
          Size
        </p>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`px-4 py-2 text-xs border transition-colors ${
                selectedSize === size
                  ? "border-black bg-black text-white"
                  : "border-gray-200 text-gray-600 hover:border-gray-400"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={handleAdd}
        className="w-full py-3 bg-black text-white text-sm tracking-wide hover:bg-gray-800 transition-colors"
      >
        {added ? "Added to Cart" : "Add to Cart"}
      </button>
    </div>
  );
}
