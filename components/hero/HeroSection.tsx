"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";

export default function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#f6f3ef]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.95),_transparent_38%),radial-gradient(circle_at_right,_rgba(255,63,52,0.11),_transparent_24%)]" />
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 pb-12 pt-8 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:pb-16 lg:pt-12">
        <div className="relative z-10 flex flex-col justify-between gap-10 lg:min-h-[5  60px] ">
          <div className="max-w-2xl space-y-8">
            <p className="font-accent text-xs uppercase tracking-[0.24em] text-white">
              Limited Drop
            </p>
            <h1 className="max-w-xl font-display text-5xl font-black uppercase tracking-wide text-zinc-950 sm:text-7xl lg:text-[7.25rem]">
              Legends
              <br />
              Never <p className="font-accent lowercase text-red-500">fade</p>
            </h1>
            <p className="max-w-md text-sm leading-7 text-zinc-600 sm:text-base">
              Iconic sneakers. Timeless style.
              <br />
              Move with legends.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Button href="#new-arrivals">Shop now</Button>
             
            </div>
          </div>
        </div>

        
          <div className="absolute  h-[20rem] w-[20rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500/70 blur-3xl sm:h-[30rem] sm:w-[30rem]" />
          <motion.div
            animate={{ y: [0, -14, 0], rotate: [-1, 1, -1] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="relative flex w-full max-w-2xl items-center justify-center"
          >
            <div className="absolute inset-8 rounded-[2.5rem] bg-zinc-900/5 blur-2xl" />
            <div className="absolute inset-0 rounded-[2rem] border border-white/70 bg-gradient-to-br from-white via-zinc-100 to-zinc-200" />
            <div className="absolute bottom-12 left-8 h-24 w-[75%] rotate-[-6deg] rounded-full bg-red-500/90 blur-3xl" />
            <div className="absolute right-8 top-10 h-28 w-28 rounded-full bg-zinc-950/80 blur-2xl" />
            <Image
              src="/assets/images/hero-image.png"
              alt="Modern sneaker — hero"
              width={900}
              height={990}
              priority
              sizes="(min-width: 1024px) 56rem, 100vw"
              className="relative z-10 h-auto w-full max-w-[42rem] object-contain object-center px-8 py-10 drop-shadow-[0_30px_35px_rgba(0,0,0,0.18)]"
            />
          </motion.div>
          <div className="pointer-events-none absolute right-8 top-1/4 hidden h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(255,63,52,0.34),transparent_68%)] blur-2xl lg:block" />
        </div>
      
    </section>
  );
}

function HeroControlButton({
  children,
  filled = false,
  ariaLabel,
}: {
  children: React.ReactNode;
  filled?: boolean;
  ariaLabel: string;
}) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition duration-300 ${
        filled
          ? "border-zinc-950 bg-zinc-950 text-white hover:bg-zinc-800"
          : "border-zinc-300 bg-white text-zinc-950 hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
      }`}
    >
      {children}
    </button>
  );
}
