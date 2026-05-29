"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md";

type BaseProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

type ButtonAsButton = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };
type ButtonAsLink = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

function getVariantClasses(variant: ButtonVariant) {
  switch (variant) {
    case "secondary":
      return "bg-zinc-100 text-zinc-950 hover:bg-zinc-200";
    case "ghost":
      return "bg-transparent text-zinc-950 hover:bg-zinc-100";
    default:
      return "bg-zinc-950 text-white hover:bg-zinc-800";
  }
}

function getSizeClasses(size: ButtonSize) {
  return size === "sm" ? "h-10 px-4 text-sm" : "h-12 px-6 text-sm sm:text-base";
}

const sharedClasses =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950/30 focus-visible:ring-offset-2";

export default function Button(props: ButtonAsButton | ButtonAsLink) {
  const {
    children,
    variant = "primary",
    size = "md",
    className = "",
    href,
    ...rest
  } = props;

  const classes = `${sharedClasses} ${getVariantClasses(variant)} ${getSizeClasses(size)} ${className}`;

  if (href) {
    const linkProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;

    return (
      <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
        <Link href={href} className={classes} {...linkProps}>
          {children}
        </Link>
      </motion.div>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;

  return (
    <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} className="inline-flex">
      <button className={classes} {...buttonProps}>
        {children}
      </button>
    </motion.div>
  );
}
