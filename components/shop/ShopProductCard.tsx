"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Plus, Sparkles } from "lucide-react";
import type { ShopProduct } from "@/lib/data";

interface ShopProductCardProps {
  product: ShopProduct;
  onAddToCart: (product: ShopProduct) => void;
}

export default function ShopProductCard({ product, onAddToCart }: ShopProductCardProps) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.25 }}
      className="group overflow-hidden rounded-[1.9rem] border border-zinc-200 bg-white shadow-[0_18px_55px_rgba(15,23,42,0.06)]"
    >
      <div className="relative aspect-[1.08/1] overflow-hidden bg-zinc-100">
        <div className="absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-700 backdrop-blur">
          <Sparkles className="h-3.5 w-3.5 text-red-500" />
          {product.brand}
        </div>
        <motion.div whileHover={{ scale: 1.08 }} className="h-full w-full">
          <Image
            src={product.image}
            alt={product.alt}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
            className="object-contain object-center p-5 transition duration-500"
          />
        </motion.div>
      </div>

      <div className="space-y-4 p-5">
        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-zinc-400">
            {product.category}
          </p>
          <h3 className="text-lg font-semibold text-zinc-950">{product.name}</h3>
          <p className="text-sm text-zinc-500">{product.colorway}</p>
        </div>

        <div className="flex items-center justify-between gap-4">
          <p className="text-lg font-semibold text-zinc-950">{product.price}</p>
          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-zinc-950 px-4 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-red-500"
            aria-label={`Add ${product.name} to cart`}
          >
            <Plus className="h-4 w-4" />
            Add to cart
          </button>
        </div>
      </div>
    </motion.article>
  );
}
