"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

const paymentMethods = [
  {
    name: "Commercial Bank of Ethiopia",
    logo: "https://ethiopianlogos.com/logos/commercial_bank_of_ethiopia/commercial_bank_of_ethiopia.png",
    account: "100445596047",
    holder: "Befiker Gezahegn",
  },
  {
    name: "Abyssinia Bank",
    logo: "https://ethiopianlogos.com/logos/bank_of_abyssinia/bank_of_abyssinia.png",
    account: "48514014",
    holder: "Befiker Gezahegn",
  },
  {
    name: "Telebirr",
    logo: "https://ethiopianlogos.com/logos/tele_birr/tele_birr.png",
    account: "0946685829",
    holder: "Befiker Gezahegn",
  },
];

export default function CheckoutPage() {
  const { items, total } = useCart();

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 md:py-16">
      <div className="text-center mb-12">
        <h1 className="text-2xl md:text-3xl font-serif mb-3">Complete Your Order</h1>
        <p className="text-sm text-gray-500">
          Review your items and choose a payment method below.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500 mb-6">Your cart is empty.</p>
          <Link
            href="/#collection"
            className="inline-block px-6 py-3 bg-black text-white text-sm tracking-wide hover:bg-gray-800 transition-colors"
          >
            Shop Collection
          </Link>
        </div>
      ) : (
        <>
          <section className="mb-12">
            <h2 className="text-sm font-sans tracking-[0.2em] uppercase text-gray-400 mb-6">
              Order Summary
            </h2>
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}`}
                  className="flex gap-4 pb-4 border-b border-gray-100"
                >
                  <div className="relative w-16 h-20 shrink-0 bg-gray-100">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex justify-between items-center">
                    <div>
                      <h3 className="text-sm font-medium">{item.product.name}</h3>
                      <p className="text-xs text-gray-400 mt-0.5">
                        Size: {item.size} &middot; Qty: {item.quantity}
                      </p>
                    </div>
                    <p className="text-sm text-gray-700">{item.product.price}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center pt-4 text-base font-medium">
              <span className="text-gray-500">Total</span>
              <span>{total.toLocaleString()} ETB</span>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-sm font-sans tracking-[0.2em] uppercase text-gray-400 mb-6">
              Select Payment Method
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {paymentMethods.map((method) => (
                <div
                  key={method.name}
                  className="border border-gray-200 p-6 flex flex-col items-center text-center"
                >
                  <div className="relative w-20 h-20 mb-4">
                    <Image
                      src={method.logo}
                      alt={method.name}
                      fill
                      className="object-contain"
                      sizes="80px"
                      unoptimized
                    />
                  </div>
                  <h3 className="text-sm font-medium mb-3">{method.name}</h3>
                  <div className="text-xs text-gray-500 space-y-1">
                    <p className="font-mono tracking-wide">{method.account}</p>
                    <p>{method.holder}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-gray-50 border border-gray-200 p-6 md:p-8 text-center">
            <h2 className="text-sm font-sans tracking-[0.2em] uppercase text-gray-400 mb-4">
              Confirm Your Payment
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed max-w-2xl mx-auto">
              After completing your payment, take a screenshot of your order summary
              above along with your payment receipt. Send both to{" "}
              <a
                href="https://t.me/@imbefiker"
                target="_blank"
                rel="noopener noreferrer"
                className="text-black underline hover:text-gray-500 transition-colors"
              >
                @imbefiker
              </a>{" "}
              on Telegram to confirm your order.
            </p>
            <a
              href="https://t.me/@imbefiker"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-black text-white text-sm tracking-wide hover:bg-gray-800 transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
              </svg>
              Send Confirmation on Telegram
            </a>
          </section>
        </>
      )}
    </div>
  );
}
