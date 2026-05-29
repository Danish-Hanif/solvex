"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Filter } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import ShopProductCard from "./ShopProductCard";
import CartSidebar from "./CartSidebar";
import { shopProducts } from "@/lib/data";

const brandFilters = ["All", ...Array.from(new Set(shopProducts.map((product) => product.brand)))];

function ShopPageContent() {
  const [activeBrand, setActiveBrand] = useState("All");
  const { addToCart, itemCount } = useCart();

  const visibleProducts = useMemo(() => {
    return shopProducts.filter((product) => activeBrand === "All" || product.brand === activeBrand);
  }, [activeBrand]);

  return (
    <main className="bg-[#f6f3ef] text-zinc-950">
      <section className="border-b border-zinc-200 bg-[linear-gradient(180deg,#faf8f5_0%,#f6f3ef_100%)] px-4 pb-10 pt-10 sm:px-6 lg:px-8 lg:pb-14 ">
        <div className="mx-auto max-w-7xl space-y-8">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div className="space-y-5">
              
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-red-500">Shop</p>
              <h1 className="font-display max-w-3xl text-4xl font-black uppercase tracking-wider sm:text-6xl lg:text-8xl">
                Multi-brand sneaker marketplace
              </h1>
              <p className="max-w-2xl text-sm leading-7 text-zinc-600 sm:text-base">
                Browse premium pairs from Nike, Jordan, Adidas, New Balance, Puma, and Converse. Add the 
                pairs you want, then review them instantly in your cart.
              </p>
            </div>

            <div className="rounded-4xl border border-zinc-200 bg-white p-4 shadow-[0_20px_70px_rgba(15,23,42,0.06)] sm:p-5">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[1.25rem] bg-zinc-950 text-white sm:h-14 sm:w-14">
                  <Filter className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-zinc-400">
                    Cart Summary
                  </p>
                  <p className="mt-1 text-lg font-semibold text-zinc-950 sm:text-xl">{itemCount} items ready</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-zinc-500 sm:text-base">
                The cart stays visible while you shop so you can build a complete rotation without
                losing track of your picks.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex w-full items-center gap-3 overflow-x-auto pb-1">
              {brandFilters.map((brand) => (
                <button
                  key={brand}
                  type="button"
                  onClick={() => setActiveBrand(brand)}
                  className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition ${
                    activeBrand === brand
                      ? "border-zinc-950 bg-zinc-950 text-white"
                      : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-950 hover:text-zinc-950"
                  }`}
                >
                  {brand}
                </button>
              ))}
            </div>

            <div />
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_380px] lg:items-start">
          <div className="space-y-8">
            <SectionHeading
              eyebrow="Curated Brands"
              title="Sneakers from every lane"
              description="A broad mix of silhouettes and labels, from retro basketball icons to clean terrace classics and modern runners."
              action={<Button href="#cart" variant="ghost">View cart</Button>}
            />

            {visibleProducts.length === 0 ? (
              <div className="rounded-4xl border border-dashed border-zinc-300 bg-white px-6 py-16 text-center">
                <p className="text-lg font-semibold text-zinc-950">No sneakers match your search.</p>
                <p className="mt-2 text-sm text-zinc-500">Try a different brand filter or keyword.</p>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3">
                {visibleProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.4, delay: index * 0.04 }}
                  >
                    <ShopProductCard product={product} onAddToCart={addToCart} />
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          <div id="cart" className="lg:pt-14">
            <CartSidebar />
          </div>
        </div>
      </section>
    </main>
  );
}

export default function ShopPage() {
  return (
    <div className="min-h-screen bg-[#f6f3ef]">
      <ShopPageContent />
    </div>
  );
}
