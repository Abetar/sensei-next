"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu } from "lucide-react";

const links = [
  { href: "#menu", label: "Menú" },
  { href: "#sucursales", label: "Sucursales" },
  { href: "#franquicias", label: "Franquicias" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 backdrop-blur bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between p-4">
        {/* LOGO */}
        <Link href="/" className="flex items-center">
          <Image
            src="/logo_sensei.png"
            alt="Sensei Logo"
            width={240}   // ajusta según tamaño real
            height={80}
            priority
          />
        </Link>

        {/* Botón móvil */}
        <button
          className="md:hidden"
          aria-label="Abrir menú"
          onClick={() => setOpen(!open)}
        >
          <Menu />
        </button>

        {/* Links desktop */}
        <ul className="hidden gap-6 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="hover:text-pink-200 transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="/pedir"
              className="rounded-xl border bg-white text-[#0f0e17] px-5 py-3 font-semibold hover:bg-white/10"
            >
              Pedir en línea
            </a>
          </li>
        </ul>
      </nav>

      {/* Menú móvil */}
      {open && (
        <div className="md:hidden border-t border-white/10 bg-[#0f0e17]">
          <ul className="mx-auto max-w-6xl p-4 space-y-3">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="/pedir"
                className="block rounded-lg bg-pink-500/90 px-4 py-2 font-medium"
              >
                Pedir en línea
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
