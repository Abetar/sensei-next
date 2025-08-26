"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Highlight } from "@/lib/data";
import { menuHighlights } from "@/lib/data";

const formatMXN = (n: number) =>
  new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" }).format(n);

export default function MenuHighlights() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {menuHighlights.map((item: Highlight, i) => (
        <motion.article
          key={item.name}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: i * 0.05 }}
          className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5"
        >
          <div className="relative aspect-[4/3]">
            <Image
              src={item.img}
              alt={item.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            />
            {item.tag && (
              <span className="absolute left-3 top-3 rounded-full bg-pink-500/90 px-3 py-1 text-sm font-medium">
                {item.tag}
              </span>
            )}
          </div>

          <div className="p-4">
            <h3 className="text-lg font-semibold">{item.name}</h3>

            {/* solo precio si existe */}
            {typeof item.price === "number" && (
              <div className="mt-3 text-lg font-bold">
                {formatMXN(item.price)}
              </div>
            )}
          </div>
        </motion.article>
      ))}
    </div>
  );
}
