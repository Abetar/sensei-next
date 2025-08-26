"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Handshake,
  BadgePercent,
  Clock,
  FileText,
  MapPin,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { useMemo } from "react";

const CONTACT = {
  email: "franquicias@sensei.com.mx",
  phone: "+52 999 000 0000",
  whatsapp:
    "https://wa.me/529990000000?text=Hola%20quiero%20informes%20de%20franquicias%20Sensei",
  formEndpoint: "https://formspree.io/f/FORM_ENDPOINT", // <- reemplaza
};

const bullets = [
  {
    icon: <ShieldCheck className="h-5 w-5" />,
    text: "Know-how y manuales estandarizados",
  },
  {
    icon: <Handshake className="h-5 w-5" />,
    text: "Capacitación y acompañamiento en apertura",
  },
  {
    icon: <Clock className="h-5 w-5" />,
    text: "Asistencia los 365 días del año",
  },
  {
    icon: <FileText className="h-5 w-5" />,
    text: "Auditorías bimestrales de operación",
  },
  { icon: <BadgePercent className="h-5 w-5" />, text: "Regalías 5% ventas" },
  {
    icon: <BadgePercent className="h-5 w-5" />,
    text: "1% publicidad corporativa",
  },
];

const requisitos = [
  "Inversión inicial",
  "Ubicación aprobada",
  "Perfil operador/gestor",
  "Apego a manuales",
  "Cumplimiento normativo",
];

const pasos = [
  {
    n: "01",
    t: "Aplicación",
    d: "Evaluación de plaza y perfil. Pre-aprobación.",
  },
  {
    n: "02",
    t: "Apertura",
    d: "Proyecto, adecuaciones, proveedores y capacitación.",
  },
  { n: "03", t: "Operación", d: "Inicio con auditorías y soporte continuo." },
];

export default function FranquiciasView() {
  const orgLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Sensei",
      url: "https://example.com",
      logo: "/logo.png",
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "franchise",
          email: CONTACT.email,
          telephone: CONTACT.phone,
          areaServed: "MX",
          availableLanguage: ["es", "en"],
        },
      ],
    }),
    []
  );

  return (
    <main className="relative">
      {/* JSON-LD (puede ir en client sin problema) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }}
      />

      {/* HERO */}
      <section className="relative overflow-hidden py-16">
        <div className="container-6xl grid items-center gap-10 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <p className="tracking-[0.35em] text-xs uppercase text-[color:var(--muted)]">
              Franquicias
            </p>
            <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">
              Crece con <span className="text-brand-ink">Sensei</span>
            </h1>
            <p className="mt-3 text-[color:var(--muted)]">
              Sistema de franquicias con manuales, capacitación, asesoría de
              apertura y soporte 365 días.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={CONTACT.whatsapp} className="btn btn-brand">
                Quiero información
              </a>
              <a href={`mailto:${CONTACT.email}`} className="btn">
                Escríbenos
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative aspect-video w-full overflow-hidden rounded-xl border-subtle hero-glow"
          >
            <Image
              src="/franquicias.png"
              alt="Franquicia Sensei"
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        </div>
      </section>

      {/* BENEFICIOS */}
      <section className="pb-6">
        <div className="container-6xl grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {bullets.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.03 }}
              className="card flex items-center gap-3 p-4"
            >
              <div className="rounded-lg bg-brand/20 p-2 text-brand-ink">
                {b.icon}
              </div>
              <p className="text-sm">{b.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* REQUISITOS */}
      <section className="py-10">
        <div className="container-6xl">
          <h2 className="text-xl font-semibold">Requisitos</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {requisitos.map((r) => (
              <span
                key={r}
                className="rounded-full border border-brand/40 bg-brand/20 px-3 py-1 text-sm font-medium text-brand-ink/90"
              >
                {r}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* PASOS */}
      <section className="py-8">
        <div className="container-6xl grid gap-4 md:grid-cols-3">
          {pasos.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.03 }}
              className="card p-5"
            >
              <div className="text-brand font-extrabold">{s.n}</div>
              <h3 className="mt-1 text-lg font-semibold">{s.t}</h3>
              <p className="mt-1 text-[color:var(--muted)]">{s.d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* INFO / CONTACTO / HORARIOS */}
      <section className="py-12">
        <div className="container-6xl grid gap-6 md:grid-cols-3">
          <div className="card p-5">
            <p className="tracking-[0.25em] text-xs uppercase muted">
              Dirección corporativa
            </p>
            <div className="mt-3 space-y-1 text-sm">
              <p>Calle 25 #313 por calles 48 y 50</p>
              <p>Col. Ampliación Revolución</p>
              <p>Mérida, Yucatán, México. C.P. 97115</p>
            </div>
            <div className="mt-4 space-y-1 text-sm">
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4" /> +52 999 941 69 23
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4" />{" "}
                <a className="underline" href={`mailto:${CONTACT.email}`}>
                  {CONTACT.email}
                </a>
              </p>
            </div>
          </div>

          <div className="card p-5">
            <p className="tracking-[0.25em] text-xs uppercase muted">
              Contacto
            </p>
            <form
              action={CONTACT.formEndpoint}
              method="POST"
              className="mt-3 grid gap-3"
            >
              <label className="grid gap-1">
                <span className="text-sm">Nombre completo*</span>
                <input
                  name="name"
                  required
                  className="rounded-md border-subtle px-3 py-2 bg-white"
                />
              </label>
              <label className="grid gap-1">
                <span className="text-sm">Email*</span>
                <input
                  type="email"
                  name="email"
                  required
                  className="rounded-md border-subtle px-3 py-2 bg-white"
                />
              </label>
              <label className="grid gap-1">
                <span className="text-sm">Mensaje</span>
                <textarea
                  name="message"
                  rows={4}
                  className="rounded-md border-subtle px-3 py-2 bg-white"
                />
              </label>
              <button className="btn btn-brand mt-2 flex items-center gap-2">
                <Send className="h-4 w-4" /> Enviar
              </button>
              <p className="muted text-xs">
                Al enviar aceptas ser contactado(a) para información de
                franquicias.
              </p>
            </form>
          </div>

          <div className="card p-5">
            <p className="tracking-[0.25em] text-xs uppercase muted">
              Horarios de operación
            </p>
            <ul className="mt-3 text-sm">
              <li>Lunes a Domingo: 1:00pm – 11:00pm</li>
            </ul>
            <a
              href="/sucursales"
              className="mt-4 inline-flex items-center gap-2 text-sm underline"
            >
              <MapPin className="h-4 w-4" /> Ver sucursales
            </a>
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="container-6xl flex flex-wrap items-center gap-3">
          <a href={CONTACT.whatsapp} className="btn btn-brand">
            Agenda una llamada
          </a>
          <a href={`mailto:${CONTACT.email}`} className="btn">
            Escríbenos
          </a>
          <p className="muted">¿Dudas? Resolvemos en menos de 24h.</p>
        </div>
      </section>
    </main>
  );
}
