"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import ProductCard from "./ProductCard";
import { products } from "@/lib/data";

export default function NewArrivals() {
  return (
    <section id="new-arrivals" className="bg-[#f6f3ef] px-4 py-8 sm:px-6 lg:px-8 lg:py-14">
      <div className="mx-auto max-w-7xl space-y-8">
        <SectionHeading
          eyebrow="Curated Drop"
          title="New Arrivals"
          description="A clean edit of the season’s most wanted silhouettes, selected for everyday wear and elevated street style."
          action={<Button href="#shop" variant="ghost">View all</Button>}
        />

        <div className="grid gap-5 md:grid-cols-3 xl:grid-cols-4">
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
            >
              <ProductCard {...product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
