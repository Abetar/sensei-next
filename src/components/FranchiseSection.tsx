"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Store,
  Handshake,
  ShieldCheck,
  BadgePercent,
  Clock,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";

const contactEmail = "franquicias@sensei.com.mx";
const whatsappLink =
  "https://wa.me/529999999999?text=Hola%20quiero%20informes%20de%20franquicias";

export default function FranchiseSection() {
  return (
    <section id="franquicias" className="relative py-4">
      <div className="container-6xl">
        {/* Header */}
        <header className="mb-12 max-w-3xl">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-semibold sm:text-4xl"
          >
            Crece con <span className="text-brand-ink">Sensei</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="mt-2 text-[color:var(--muted)]"
          >
            Un modelo probado, manuales claros y acompañamiento de apertura a
            operación.
          </motion.p>
        </header>

        {/* Hero card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="card grid items-center gap-8 p-6 md:grid-cols-2"
        >
          <div>
            <h3 className="text-2xl font-semibold">Acompañamiento 360°</h3>
            <p className="mt-2 text-[color:var(--muted)]">
              Te guiamos en capacitación, montaje, apertura, marketing local y
              auditorías periódicas para asegurar estándar de calidad y
              rentabilidad.
            </p>

            {/* Bullets */}
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-brand" />
                Manuales operativos y recetarios estandarizados
              </li>
              <li className="flex items-center gap-2">
                <Handshake className="h-5 w-5 text-brand" />
                Capacitación inicial + soporte continuo
              </li>
              <li className="flex items-center gap-2">
                <BadgePercent className="h-5 w-5 text-brand" />
                Acuerdos con proveedores
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-brand" />
                Apertura asistida y auditorías programadas
              </li>
            </ul>

            {/* CTAs */}
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="/franquicias" className="btn btn-brand">
                Quiero información
              </a>
              <a href={`mailto:${contactEmail}`} className="btn">
                Escríbenos
              </a>
            </div>
          </div>

          <div className="relative aspect-video w-full overflow-hidden rounded-xl border-subtle hero-glow">
            <Image
              src="/franquicias.png"
              alt="Franquicia Sensei"
              fill
              className="object-cover"
              priority
            />
          </div>
        </motion.div>

        {/* Métricas */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <MetricCard
            icon={<Store className="h-5 w-5" />}
            label="Formato"
            value="Restaurante / Delivery"
          />
          <MetricCard
            icon={<Clock className="h-5 w-5" />}
            label="Apertura estimada"
            value="90–120 días"
          />
          <MetricCard
            icon={<BadgePercent className="h-5 w-5" />}
            label="Soporte"
            value="Operativo y Marketing"
          />
        </div>

        {/* Requisitos rápidos */}
        <div className="mt-12 rounded-2xl border-subtle p-6">
          <h4 className="text-xl font-semibold">Requisitos</h4>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              "Inversión inicial",
              "Ubicación aprobada",
              "Perfil operador/gestor",
              "Apego a manuales",
              "Cumplimiento normativo",
            ].map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-brand/40 bg-brand/20 px-3 py-1 text-sm font-medium text-brand-ink/90"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>

        {/* Timeline / Pasos */}
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          <Step
            number="01"
            title="Aplicación"
            desc="Evaluación de plaza y perfil. Pre-aprobación."
          />
          <Step
            number="02"
            title="Apertura"
            desc="Proyecto ejecutivo, adecuaciones y capacitación."
          />
          <Step
            number="03"
            title="Operación"
            desc="Inicio de operaciones con auditorías y soporte."
          />
        </div>

        {/* FAQ compacto */}
        <div className="mt-12 grid gap-3 md:grid-cols-2">
          <FaqItem
            q="¿Incluyen capacitación?"
            a="Sí, capacitación inicial y refuerzos periódicos."
          />
          <FaqItem
            q="¿Apoyan con proveedores?"
            a="Contamos con acuerdos y lista de proveedores homologados."
          />
          <FaqItem
            q="¿Tiempo de apertura?"
            a="Entre 90 y 120 días, sujeto a obra civil y permisos."
          />
          <FaqItem
            q="¿Marketing local?"
            a="Guía de activación y materiales de marca listos."
          />
        </div>

        {/* CTA final */}
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a href={whatsappLink} className="btn btn-brand">
            Agenda una llamada
          </a>
          <a href="/franquicias" className="btn">
            Ver detalles
          </a>
          <p className="muted">Correo: {contactEmail}</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- Subcomponentes ---------- */

function MetricCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="card flex items-start gap-3 p-4"
    >
      <div className="rounded-lg bg-brand/20 p-2 text-brand-ink">{icon}</div>
      <div>
        <div className="text-sm muted">{label}</div>
        <div className="text-base font-semibold">{value}</div>
      </div>
    </motion.div>
  );
}

function Step({
  number,
  title,
  desc,
}: {
  number: string;
  title: string;
  desc: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="card p-5"
    >
      <div className="text-brand font-extrabold">{number}</div>
      <h5 className="mt-1 text-lg font-semibold">{title}</h5>
      <p className="mt-1 text-[color:var(--muted)]">{desc}</p>
    </motion.div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl border-subtle">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-4 py-3 text-left"
      >
        <span className="font-medium">{q}</span>
        <ChevronDown
          className={`h-5 w-5 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && <div className="px-4 pb-4 text-[color:var(--muted)]">{a}</div>}
    </div>
  );
}
