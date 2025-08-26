"use client";
import { motion } from "framer-motion";

export default function FranchiseCTA() {
  const perks = [
    "Know-how y manuales",
    "Capacitación y apertura",
    "Asistencia 365 días",
    "Auditorías bimestrales",
    "5% regalías, 1% publicidad",
  ];

  return (
    <div className="grid items-center gap-8 rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.03] p-6 md:grid-cols-2">
      <div>
        <h3 className="text-2xl font-semibold">Crece con una marca sólida</h3>
        <p className="mt-2 text-white/70">
          Programa de franquicias con soporte continuo y un modelo probado.
        </p>
        <ul className="mt-4 space-y-2 text-white/80 list-disc list-inside">
          {perks.map((p) => (<li key={p}>{p}</li>))}
        </ul>
        <a href="/franquicias" className="mt-5 inline-block rounded-xl bg-pink-500/90 px-5 py-3 font-semibold hover:bg-pink-400">Quiero información</a>
      </div>
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="aspect-video rounded-xl border border-white/10 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.18),rgba(255,255,255,0)_60%)]"
        aria-hidden
      />
    </div>
  );
}
