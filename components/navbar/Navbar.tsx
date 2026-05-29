"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, ShoppingBag, User, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks } from "@/lib/data";
import CartDrawer from "@/components/cart/CartDrawer";
import { useCart } from "@/components/cart/CartProvider";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const { itemCount } = useCart();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled ? "bg-white/85 shadow-[0_12px_40px_rgba(15,23,42,0.08)] backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
          <span className="relative h-10 w-10 overflow-hidden rounded-full border border-zinc-200 bg-white shadow-sm">
            <Image
              src="/sneaker-mark.svg"
              alt="Sneaker brand mark"
              fill
              sizes="40px"
              className="object-cover"
            />
          </span>
          <span className="text-xl font-black tracking-[0.25em] text-zinc-950">KICKS.</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/account" aria-label="Account">
            <button className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 text-zinc-950 transition hover:border-zinc-950 hover:bg-zinc-950 hover:text-white">
              <User className="h-4 w-4" />
            </button>
          </Link>
          <div>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label="Shopping bag"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 text-zinc-950 transition hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
            >
              <span className="relative flex items-center justify-center">
                <ShoppingBag className="h-4 w-4" />
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-semibold text-white">
                  {itemCount}
                </span>
              </span>
            </button>
            <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-950 shadow-sm transition hover:bg-zinc-50 lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-zinc-950/55 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              className="ml-auto flex h-full w-full max-w-sm flex-col bg-white px-6 py-6 shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3" onClick={() => setMobileOpen(false)}>
                  <span className="relative h-10 w-10 overflow-hidden rounded-full border border-zinc-200 bg-white shadow-sm">
                    <Image
                      src="/sneaker-mark.svg"
                      alt="Sneaker brand mark"
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </span>
                  <span className="text-lg font-black tracking-[0.25em] text-zinc-950">KICKS.</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 text-zinc-950"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-10 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="border-b border-zinc-100 pb-4 text-lg font-medium text-zinc-950"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="mt-auto grid grid-cols-3 gap-3 pt-8 text-center text-sm text-zinc-500">
                <MobileIconButton label="Search">
                  <Search className="h-4 w-4" />
                </MobileIconButton>
                <MobileIconButton label="Account">
                  <User className="h-4 w-4" />
                </MobileIconButton>
                <button onClick={() => setCartOpen(true)} className="inline-flex items-center justify-center rounded-2xl border border-zinc-200 px-3 py-4 text-zinc-950 transition hover:border-zinc-950 hover:bg-zinc-950 hover:text-white">
                  <ShoppingBag className="h-4 w-4" />
                  <span className="sr-only">Open cart</span>
                </button>
              </div>
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function IconButton({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 text-zinc-950 transition hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
    >
      {children}
    </button>
  );
}

function MobileIconButton({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="inline-flex flex-col items-center justify-center gap-2 rounded-2xl border border-zinc-200 px-3 py-4 text-zinc-950 transition hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
    >
      {children}
      <span className="text-xs font-medium text-zinc-500">{label}</span>
    </button>
  );
}
