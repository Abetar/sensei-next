"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, MapPin, Copy } from "lucide-react";
import type { BranchGroup } from "@/lib/branches";
import { BRANCH_GROUPS } from "@/lib/branches";

export default function Locations() {
  const [active, setActive] = useState<string>("Todas");

  const groups = useMemo(() => {
    if (active === "Todas") return BRANCH_GROUPS;
    return BRANCH_GROUPS.filter((g) => g.group === active);
  }, [active]);

  return (
    <section className="py-10">
      <div className="container-6xl">
        {/* Filtros */}
        <div className="mb-6 flex flex-wrap items-center gap-2">
          {["Todas", ...BRANCH_GROUPS.map((g) => g.group)].map((g) => (
            <button
              key={g}
              onClick={() => setActive(g)}
              className={`px-3 py-1 text-sm rounded-full border transition
                ${active === g
                  ? "bg-brand/90 text-brand-ink border-brand"
                  : "bg-brand/15 text-brand-ink/90 border-brand/40 hover:bg-brand/25"}`}
              aria-pressed={active === g}
            >
              {g}
            </button>
          ))}
        </div>

        {/* Listado */}
        <div className="space-y-8">
          {groups.map((group) => (
            <div key={group.group}>
              <h3 className="mb-3 text-xl font-semibold">{group.group}</h3>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((b, i) => (
                  <motion.article
                    key={b.mapUrl}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: i * 0.03 }}
                    className="card p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <div className="rounded-lg bg-brand/20 p-2 text-brand-ink">
                          <MapPin className="h-5 w-5" />
                        </div>
                        <div>
                          <h4 className="font-semibold leading-tight">{b.label}</h4>
                          <p className="muted text-sm">Abrir en Google Maps</p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-1">
                        <a
                          href={b.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-brand px-3 py-2"
                          aria-label="Ver mapa"
                          title="Ver mapa"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                        <button
                          className="btn px-3 py-2"
                          onClick={() => copyToClipboard(b.mapUrl)}
                          aria-label="Copiar enlace"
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
