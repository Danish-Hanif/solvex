"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { brandLogos } from "@/lib/data";

export default function BrandLogos() {
  return (
    <section id="brands" className="bg-[#f6f3ef] px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
      <h2 className="font-accent text-red-500 uppercase tracking-widest my-2 text-center font-bold text-3xl">BRANDS</h2>
      <div className="mx-auto max-w-7xl rounded-[1.5rem] border border-zinc-200 bg-white px-4 py-5 shadow-[0_14px_40px_rgba(15,23,42,0.04)] sm:px-6">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {brandLogos.map((brand, index) => (
            <motion.div
              key={brand.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              whileHover={{ opacity: 1, scale: 1.03 }}
              className="group overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 px-3 py-3 text-zinc-500 transition hover:border-zinc-950/15 hover:text-zinc-950"
            >
              <div className="space-y-3">
                <div className="relative aspect-[1.3/1] overflow-hidden rounded-xl bg-white">
                  <Image
                    src={brand.image}
                    alt={brand.alt}
                    fill
                    sizes="(min-width: 1024px) 16vw, (min-width: 640px) 30vw, 50vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="text-center text-xs font-semibold uppercase tracking-[0.24em] text-current">
                  {brand.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
