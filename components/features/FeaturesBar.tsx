"use client";

import { motion } from "framer-motion";
import { Headphones, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import Image from "next/image";
import { features } from "@/lib/data";

const iconMap = {
  "shield-check": ShieldCheck,
  truck: Truck,
  "rotate-ccw": RotateCcw,
  headphones: Headphones,
};

export default function FeaturesBar() {
  return (
    <section className="bg-[#f6f3ef] px-4 pb-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[2rem] bg-zinc-950 p-4 shadow-[0_24px_70px_rgba(15,23,42,0.24)] sm:p-5">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon];

            return (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                whileHover={{ y: -2 }}
                className="group rounded-[1.5rem] border border-white/8 bg-white/5 px-5 py-5 text-white transition hover:border-red-400/40 hover:bg-white/8"
              >
                  <div className="space-y-4">
                    <div className="relative h-28 overflow-hidden rounded-[1.25rem] bg-white/8">
                      <Image
                        src={feature.image}
                        alt={feature.alt}
                        fill
                        sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/45 via-zinc-950/10 to-transparent" />
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-white transition group-hover:bg-red-500 group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-base font-semibold">{feature.title}</h3>
                        <p className="max-w-xs text-sm leading-6 text-white/65">{feature.description}</p>
                      </div>
                    </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
