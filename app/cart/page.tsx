"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, total } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-serif mb-4">Your Cart is Empty</h1>
        <p className="text-sm text-gray-500 mb-8">
          Looks like you haven&apos;t added anything yet.
        </p>
        <Link
          href="/#collection"
          className="inline-block px-6 py-3 bg-black text-white text-sm tracking-wide hover:bg-gray-800 transition-colors"
        >
          Shop Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-serif">Shopping Cart</h1>
        <button
          onClick={clearCart}
          className="text-xs text-gray-400 hover:text-black transition-colors tracking-wide"
        >
          Clear All
        </button>
      </div>

      <div className="space-y-6">
        {items.map((item) => (
          <div
            key={`${item.product.id}-${item.size}`}
            className="flex gap-4 md:gap-6 pb-6 border-b border-gray-100"
          >
            <div className="relative w-20 h-24 md:w-24 md:h-28 shrink-0 bg-gray-100">
              <Image
                src={item.product.image}
                alt={item.product.name}
                fill
                className="object-cover"
                sizes="96px"
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-sm font-medium">{item.product.name}</h3>
                  <p className="text-xs text-gray-400 mt-0.5">Size: {item.size}</p>
                </div>
                <p className="text-sm text-gray-700">{item.product.price}</p>
              </div>

              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() =>
                      updateQuantity(item.product.id, item.size, item.quantity - 1)
                    }
                    disabled={item.quantity <= 1}
                    className="w-7 h-7 border border-gray-200 text-xs hover:border-gray-400 transition-colors disabled:opacity-30"
                  >
                    −
                  </button>
                  <span className="text-sm w-4 text-center">{item.quantity}</span>
                  <button
                    onClick={() =>
                      updateQuantity(item.product.id, item.size, item.quantity + 1)
                    }
                    className="w-7 h-7 border border-gray-200 text-xs hover:border-gray-400 transition-colors"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => removeItem(item.product.id, item.size)}
                  className="text-xs text-gray-400 hover:text-black transition-colors"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 pt-6 border-t border-gray-200">
        <div className="flex justify-between items-center text-base">
          <span className="text-gray-500">Total</span>
          <span className="font-medium">{total.toLocaleString()} ETB</span>
        </div>

        <Link
          href="/checkout"
          className="block w-full mt-6 py-3 bg-black text-white text-sm tracking-wide text-center hover:bg-gray-800 transition-colors"
        >
          Checkout
        </Link>
        <p className="mt-3 text-xs text-gray-400 text-center">
          Shipping calculated at checkout
        </p>
      </div>
    </div>
  );
}
