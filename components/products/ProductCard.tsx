"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Heart, Plus } from "lucide-react";
import type { ProductItem } from "@/lib/data";
import { useCart } from "@/components/cart/CartProvider";

type ProductCardProps = ProductItem;

export default function ProductCard({ id, name, price, image, alt, brand }: ProductCardProps) {
  const { addToCart } = useCart();
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.25 }}
      className="group overflow-hidden rounded-[1.75rem] border border-zinc-200 bg-white shadow-[0_18px_55px_rgba(15,23,42,0.06)]"
    >
      <div className="relative aspect-[1.1/1] overflow-hidden bg-zinc-100">
        <button
          type="button"
          aria-label={`Save ${name} to wishlist`}
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-zinc-950 shadow-sm backdrop-blur transition hover:bg-zinc-950 hover:text-white"
        >
          <Heart className="h-4 w-4" />
        </button>
        <motion.div whileHover={{ scale: 1.08 }} className="h-full w-full">
          <Image
            src={image}
            alt={alt}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition duration-500"
          />
        </motion.div>
      </div>

      <div className="space-y-4 p-5">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-400">{brand}</p>
          <h3 className="text-base font-semibold text-zinc-950">{name}</h3>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-lg font-semibold text-zinc-950">{price}</p>
          <button
            type="button"
            onClick={() => addToCart({ id, name, price, image, alt, brand } as any)}
            aria-label={`Add ${name} to cart`}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-zinc-950 px-4 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-red-500"
          >
            <Plus className="h-4 w-4" />
            Add to cart
          </button>
        </div>
      </div>
    </motion.article>
  );
}
