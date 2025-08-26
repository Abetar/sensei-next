"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const locations = [
  "Ciudad de México",
  "Veracruz",
  "Chiapas (Tuxtla y Tapachula)",
  "Tabasco (Villahermosa)",
  "Campeche (Ciudad del Carmen)",
  "Yucatán (Mérida)",
  "Quintana Roo (Cancún, Playa del Carmen, Chetumal)",
];

export default function AboutSensei() {
  return (
    <section id="sobre" className="relative overflow-hidden py-20">
      {/* Fondos divididos y texturas */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        {/* izquierda con textura */}
        <div className="absolute inset-y-0 left-0 w-full md:w-1/2 opacity-40">
          <div className="h-full w-full bg-[url('/pattern-left.png')] bg-cover bg-center" />
        </div>
        {/* derecha con bloque suave rosado */}
        <div className="absolute inset-y-0 right-0 w-full md:w-[46%] bg-[#efe3dd]" />
      </div>

      <div className="container-6xl grid items-center gap-10 md:grid-cols-2">
        {/* Columna texto */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 max-w-xl"
        >
          <p className="tracking-[0.35em] text-xs uppercase text-[color:var(--muted)]">
            Sensei Suhi Bar
          </p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Un estilo único y casual de sushi en México
          </h2>
          <p className="mt-3 text-[color:var(--muted)]">
            Más de 10 años ofreciendo sushi fresco, ambiente relajado y servicio
            cercano.
          </p>

          <div className="mt-6 rounded-2xl border-subtle bg-white/70 p-5 shadow-sm">
            <h3 className="text-sm font-semibold">Dónde estamos</h3>
            <ul className="mt-3 grid gap-1 text-sm">
              {locations.map((c) => (
                <li key={c} className="text-[color:var(--muted)]">
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#sucursales" className="btn btn-brand">
              Ver sucursales
            </a>
            <a href="/nosotros" className="btn">
              Conócenos
            </a>
          </div>
        </motion.div>

        {/* Columna imagen con overlay de trazos */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className="relative z-10"
        >
          <div className="relative mx-auto aspect-[4/3] w-full max-w-[560px] overflow-hidden rounded-xl border-subtle shadow-lg">
            <Image
              src="/platillo_6.png"
              alt="Platillo de la casa"
              fill
              className="object-cover"
              priority
            />
            trazos verticales sutiles como en la referencia
            <Image
              src="/kanjis.png"
              alt=""
              fill
              aria-hidden
              className="pointer-events-none select-none object-cover opacity-90 mix-blend-multiply"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
