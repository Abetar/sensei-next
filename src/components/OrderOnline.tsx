"use client";

import { motion } from "framer-motion";
import { ExternalLink, Copy, ShoppingBag } from "lucide-react";

type Platform = {
  name: "Delyveri" | "Rappi" | "Uber Eats";
  url: string; // reemplaza cuando tengas el link real
  note?: string; // opcional (ej. “Envío gratis 1ra orden”)
};

const PLATFORMS: Platform[] = [
  {
    name: "Delyveri",
    url: "https://example.com/delyveri",
    note: "Sitio oficial",
  },
  {
    name: "Rappi",
    url: "https://example.com/rappi",
    note: "App disponible iOS/Android",
  },
  {
    name: "Uber Eats",
    url: "https://example.com/uber",
    note: "Entrega rápida",
  },
];

export default function OrderOnline() {
  return (
    <section id="pedidos" className="py-16">
      <div className="container-6xl">
        {/* Header */}
        <header className="mb-8">
          <p className="tracking-[0.35em] text-xs uppercase text-[color:var(--muted)]">
            Pedidos en línea
          </p>
          <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">
            Pide en tu plataforma favorita
          </h2>
          <p className="mt-2 text-[color:var(--muted)]">
            Te llevamos Sensei hasta donde estés.
          </p>
        </header>

        {/* Grid de plataformas */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PLATFORMS.map((p, i) => (
            <motion.article
              key={p.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
              className="card p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-brand/20 p-2 text-brand-ink">
                    <ShoppingBag className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{p.name}</h3>
                    {p.note && <p className="muted text-sm">{p.note}</p>}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-brand px-3 py-2"
                    aria-label={`Abrir ${p.name}`}
                    title={`Abrir ${p.name}`}
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <button
                    onClick={() => copyToClipboard(p.url)}
                    className="btn px-3 py-2"
                    aria-label={`Copiar link de ${p.name}`}
                    title="Copiar enlace"
                  >
                    <Copy className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function copyToClipboard(text: string) {
  if (navigator?.clipboard?.writeText) {
    navigator.clipboard.writeText(text);
  } else {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }
}
