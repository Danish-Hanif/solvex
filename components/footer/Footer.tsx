"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Camera, Film, Mail, MessageCircle } from "lucide-react";
import { footerLinkGroups, socialLinks } from "@/lib/data";
import Button from "@/components/ui/Button";

const socialIcons = {
  Instagram: Camera,
  X: MessageCircle,
  YouTube: Film,
};

export default function Footer() {
  return (
    <footer className="bg-zinc-950 px-4 py-12 text-white sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl space-y-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="relative h-10 w-10 overflow-hidden rounded-full border border-white/10 bg-white/5">
                <Image src="/sneaker-mark.svg" alt="KICKS brand mark" fill sizes="40px" className="object-cover p-1" />
              </span>
              <Link href="#home" className="text-2xl font-black tracking-[0.25em]">
                KICKS.
              </Link>
            </div>

            <p className="max-w-md text-sm leading-7 text-white/65">
              KICKS. is a curated sneaker marketplace built for authenticity and style — offering
              verified pairs, curated drops, fast shipping, and secure checkout. We blend editorial
              curation with modern e‑commerce to help you discover and shop the best sneakers.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((label) => {
                const Icon = socialIcons[label as keyof typeof socialIcons];
                return (
                  <button
                    key={label}
                    type="button"
                    aria-label={label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-red-500 hover:bg-red-500"
                  >
                    <Icon className="h-4 w-4" />
                  </button>
                );
              })}
            </div>

            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5 shadow-[0_20px_70px_rgba(0,0,0,0.25)]">
              <div className="relative aspect-[1.6/1] w-full">
                <Image
                  src="https://images.pexels.com/photos/1302325/pexels-photo-1302325.jpeg?auto=compress&cs=tinysrgb&w=1600"
                  alt="Sneaker editorial footer image"
                  fill
                  sizes="(min-width: 1024px) 35vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-zinc-950 via-zinc-950/20 to-transparent" />
              </div>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2">
            {footerLinkGroups.map((group) => (
              <div key={group.title} className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-white/70">
                  {group.title}
                </h3>
                <ul className="space-y-3 text-sm text-white/65">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link className="transition hover:text-white" href={link.href}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="space-y-4 sm:col-span-2 lg:col-span-1">
              <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-white/70">
                Newsletter
              </h3>
              <p className="text-sm leading-7 text-white/65">
                Get first access to drops, exclusive releases, and editorial stories.
              </p>
              <form className="flex flex-col gap-3 sm:flex-row">
                <label className="sr-only" htmlFor="newsletter-email">
                  Email address
                </label>
                <div className="flex  w-60 items-center rounded-full border border-white/10 bg-white/5 px-4 text-white/50">
                  
                  <input
                    id="newsletter-email"
                    type="email"
                    placeholder="Email address"
                    className="w-60 bg-transparent text-sm outline-none placeholder:text-white/40"
                  />
                </div>
                <Button type="submit" className="shrink-0" variant="secondary">
                  Subscribe
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 KICKS. All rights reserved.</p>
          <p>Designed for elevated sneaker shopping.</p>
        </div>
      </div>
    </footer>
  );
}
