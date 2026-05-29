"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { useState } from "react";
import { useCart } from "./CartProvider";

export default function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { items, itemCount, subtotal, increaseQuantity, decreaseQuantity, removeFromCart, clearCart } = useCart();

  return (
    <AnimatePresence>
      {open ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/60" onClick={onClose} />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 36 }}
            className="absolute right-0 top-0 h-full w-full max-w-md bg-white p-6 shadow-2xl z-50"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Your Bag</h3>
              <button type="button" onClick={onClose} aria-label="Close cart" className="inline-flex h-9 w-9 items-center justify-center rounded-full border">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-4">
              {items.length === 0 ? (
                <div className="rounded-lg border border-dashed p-6 text-center text-sm text-zinc-600">Your bag is empty</div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="relative h-16 w-16 overflow-hidden rounded-md bg-zinc-100">
                      <Image src={item.image} alt={item.alt} fill className="object-cover" sizes="64px" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-zinc-900">{item.name}</p>
                      <p className="text-xs text-zinc-500">{item.brand}</p>
                      <div className="mt-2 flex items-center gap-2">
                        <button onClick={() => decreaseQuantity(item.id)} className="inline-flex h-7 w-7 items-center justify-center rounded-full border">-</button>
                        <span className="text-sm">{item.quantity}</span>
                        <button onClick={() => increaseQuantity(item.id)} className="inline-flex h-7 w-7 items-center justify-center rounded-full border">+</button>
                      </div>
                    </div>
                    <div className="text-sm font-semibold">{item.price}</div>
                  </div>
                ))
              )}
            </div>

              <div className="mt-6 border-t pt-4">
              <div className="flex items-center justify-between text-sm text-zinc-600">
                <span>Subtotal</span>
                <span className="font-semibold">${subtotal.toFixed(2).replace(/\.00$/, "")}</span>
              </div>
              <div className="mt-4 flex gap-3">
                <button onClick={clearCart} className="flex-1 rounded-full border px-4 py-2 text-sm">Clear</button>
                <Link href="/checkout" onClick={onClose} className="flex-1 inline-flex items-center justify-center rounded-full bg-zinc-950 px-4 py-2 text-sm font-semibold text-white">Checkout</Link>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
