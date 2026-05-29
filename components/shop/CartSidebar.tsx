"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import Button from "@/components/ui/Button";
import { useCart } from "@/components/cart/CartProvider";

export default function CartSidebar() {
  const { items, itemCount, subtotal, increaseQuantity, decreaseQuantity, removeFromCart, clearCart } = useCart();

  return (
    <motion.aside
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      className="sticky top-28 space-y-5 rounded-4xl border border-zinc-200 bg-white bg-opacity-100 p-4 shadow-[0_20px_70px_rgba(15,23,42,0.08)] sm:p-5 z-30"
    >
      <div className="flex items-center gap-3 rounded-3xl border border-zinc-100 bg-zinc-50 px-4 py-3">
        <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-zinc-200 bg-white shadow-sm">
          <Image src="/sneaker-mark.svg" alt="KICKS brand logo" fill sizes="44px" className="object-cover" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-red-500">KICKS.</p>
          <p className="text-sm font-medium text-zinc-500">Premium sneaker cart</p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-red-500">Your Cart</p>
          <h2 className="mt-2 text-2xl font-black uppercase tracking-[-0.04em] text-zinc-950">
            Added Items
          </h2>
        </div>
        <div className="inline-flex h-11 min-w-11 items-center justify-center rounded-full bg-zinc-950 px-3 text-sm font-semibold text-white">
          {itemCount}
        </div>
      </div>

      {items.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-zinc-200 bg-zinc-50 px-4 py-8 text-center sm:px-5">
          <ShoppingBag className="mx-auto h-6 w-6 text-zinc-400" />
          <p className="mt-3 text-sm font-medium text-zinc-950">Your cart is empty</p>
          <p className="mt-1 text-sm leading-6 text-zinc-500">Add a pair from the shop to see it here.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className="flex gap-3 rounded-3xl border border-zinc-200 p-3 sm:gap-4">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-zinc-100 sm:h-24 sm:w-24">
                <Image src={item.image} alt={item.alt} fill className="object-contain object-center p-2" sizes="96px" />
              </div>
              <div className="min-w-0 flex-1 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-400">
                      {item.brand}
                    </p>
                    <h3 className="truncate text-sm font-semibold text-zinc-950">{item.name}</h3>
                    <p className="text-sm text-zinc-500">{item.price}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 transition hover:bg-red-500 hover:text-white"
                    aria-label={`Remove ${item.name} from cart`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex items-center rounded-full border border-zinc-200">
                    <button
                      type="button"
                      onClick={() => decreaseQuantity(item.id)}
                      className="inline-flex h-8 w-8 items-center justify-center text-zinc-600 transition hover:bg-zinc-950 hover:text-white"
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold text-zinc-950">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => increaseQuantity(item.id)}
                      className="inline-flex h-8 w-8 items-center justify-center text-zinc-600 transition hover:bg-zinc-950 hover:text-white"
                      aria-label={`Increase quantity of ${item.name}`}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="text-sm font-semibold text-zinc-950">
                    ${(Number(item.price.replace(/[^0-9.]/g, "")) * item.quantity).toFixed(2).replace(/\.00$/, "")}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

        <div className="space-y-4 rounded-3xl bg-zinc-950 p-4 text-white sm:p-5">
        <div className="flex items-center justify-between text-sm text-white/70">
          <span>Subtotal</span>
          <span className="text-base font-semibold text-white">${subtotal.toFixed(2).replace(/\.00$/, "")}</span>
        </div>
        <div className="flex items-center justify-between text-sm text-white/70">
          <span>Shipping</span>
          <span>Calculated at checkout</span>
        </div>
        <Button href="/checkout" className="w-full justify-center" variant="secondary">
          Checkout
        </Button>
        <button
          type="button"
          onClick={clearCart}
          className="w-full text-sm font-semibold uppercase tracking-wide text-white/70 transition hover:text-white"
        >
          Clear cart
        </button>
      </div>
    </motion.aside>
  );
}
