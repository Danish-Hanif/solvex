"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

export default function CollectionBanner() {
  return (
    <section id="collections" className="bg-[#f6f3ef] px-4 py-8 sm:px-6 lg:px-8 lg:py-14">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        className="relative mx-auto flex min-h-[420px] max-w-7xl overflow-hidden rounded-[2rem] bg-zinc-950"
      >
        <span id="sale" className="absolute left-0 top-0 h-px w-px" aria-hidden="true" />
        <div className="absolute inset-0">
          <Image
            src="/assets/images/hero-section-image.png"
            alt="Lifestyle sneaker campaign image"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/72 to-zinc-950/25" />
        </div>

        <div className="text-center relative z-10 grid w-full gap-10 px-6 py-10 sm:px-10 sm:py-12 lg:grid-cols-[0.9fr_1.1fr] lg:px-14 lg:py-14">
          <div className="flex max-w-xl flex-col justify-end gap-6 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-red-400">Collection Story</p>
            <h2 className="max-w-md font-display text-4xl font-black uppercase leading-[0.9]  sm:text-6xl">
              Built for the culture
            </h2>
            <p className="max-w-md text-sm leading-7 text-white/75 sm:text-base">
              Street-ready icons with a premium finish. Designed to move through the city with a
              confident, understated edge.
            </p>
            <div>
              <Button href="/shop" variant="secondary">
                Explore collections
              </Button>
            </div>
          </div>

          <div className="relative flex items-end justify-end">
            <motion.div
              animate={{ y: [0, -10, 0], rotate: [0, 1.5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative h-[280px] w-full max-w-xl sm:h-[340px] lg:h-full rounded-2xl"
            >
              <Image
                src="/assets/images/hero-section-image.png"
                alt="Lifestyle sneaker closeup"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-contain object-bottom drop-shadow-[0_24px_40px_rgba(0,0,0,0.25)] rounded-full"
              />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
