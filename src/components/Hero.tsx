"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-[88vh] pt-20 bg-[#E0D7BF]">
      {/* Fondo (puedes quitarlo si usarás video de fondo) */}
      <Image
        src="/hero.jpg"
        alt="Plato de sushi sobre fondo oscuro"
        fill
        priority
        className="object-cover opacity-[0.55] -z-10"
      />

      <div className="mx-auto flex max-w-6xl flex-col items-start justify-center gap-6 px-4 py-24 sm:py-32">
        {/* --- VIDEO DEL MUÑEQUITO --- */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="w-full"
        >
          <video
            className="motion-reduce:hidden block h-32 w-auto sm:h-40 md:h-48"
            autoPlay
            loop
            muted
            playsInline
            poster="/logo.png"
            preload="metadata"
            aria-label="Sensei cocinando sushi (logo animado)"
          >
            <source src="/logo_sensei.mp4" type="video/mp4" />
          </video>

          {/* Fallback estático si el usuario reduce animaciones */}
          <div className="hidden motion-reduce:block">
            <Image
              src="/logo.png"
              alt="Sensei (logo)"
              width={192}
              height={192}
              className="h-32 w-auto sm:h-40 md:h-48"
              priority
            />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-4xl font-bold sm:text-6xl"
        >
          Sushi fresco. Ambiente <span className="text-[#34743D]">casual</span>.
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
          className="flex gap-3"
        >
          <a
            href="#menu"
            className="rounded-xl bg-white px-5 py-3 text-[#0f0e17] font-semibold hover:bg-white/90"
          >
            Ver menú
          </a>
          <a
            href="/pedir"
            className="rounded-xl border bg-white text-[#0f0e17] px-5 py-3 font-semibold hover:bg-white/90"
          >
            Pedir en línea
          </a>
        </motion.div>
      </div>

      {/* Marquee visible y con contraste (keys únicas) */}
      <div className="mt-16">
        <div className="relative rounded-xl border border-border/70 bg-brand/8">
          <div className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]" />
          <motion.div
            aria-hidden
            className="flex gap-6 whitespace-nowrap py-3 will-change-transform"
            initial={{ x: 0 }}
            animate={{ x: ["0%", "-50%"] }}
            transition={{ ease: "linear", duration: 22, repeat: Infinity }}
          >
            {([0, 1] as const).map((loopIdx) => {
              const items = [
                "Nigiri",
                "Postres",
                "Entradas",
                "Rollos especiales",
                "Tempura",
                "Ramen",
                "Bowl",
                "Gohan",
              ];
              return (
                <div key={`loop-${loopIdx}`} className="flex gap-6">
                  {items.map((label, i) => (
                    <span
                      key={`marquee-${loopIdx}-${i}`}
                      className="rounded-md border border-brand/40 bg-brand/20 px-3 py-1 text-sm font-medium text-brand-ink/90"
                    >
                      {label}
                    </span>
                  ))}
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
