import Link from "next/link";
import Image from "next/image";
import { Instagram, Facebook, MapPin, Phone, Mail, ExternalLink } from "lucide-react";

const year = new Date().getFullYear();

const NAV = [
  { href: "/", label: "Inicio" },
  { href: "/menu", label: "Menú" },
  { href: "/franquicias", label: "Franquicias" },
  { href: "/sucursales", label: "Sucursales" },
  { href: "/contacto", label: "Contacto" },
  { href: "/facturacion", label: "Facturación" },
];

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-border/80 bg-card/60">
      <div className="container-6xl py-10">
        {/* Top */}
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand + breve */}
          <div className="space-y-3">
            <Link href="/" className="inline-flex items-center gap-3">
              {/* Usa tu logo; cambia tamaños si lo necesitas */}
              <Image src="/logo_sensei.png" alt="Sensei" width={120} height={40} className="h-10 w-auto" />
            </Link>
            <p className="muted text-sm">
              Sushi fresco y ambiente casual. Pide en línea o visítanos en nuestras sucursales.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="rounded-lg border-subtle p-2 hover:bg-white/10"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="rounded-lg border-subtle p-2 hover:bg-white/10"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Sitemap */}
          <nav className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-2">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm hover:underline underline-offset-4"
              >
                {item.label}
              </Link>
            ))}
            {/* CTA pedidos (opcional) */}
            <a
              href="/pedidos"
              className="col-span-2 mt-2 w-max rounded-md border border-brand/40 bg-brand/20 px-3 py-1 text-sm font-medium text-brand-ink/90 hover:bg-brand/30 md:col-span-1"
            >
              Pedidos en línea
            </a>
          </nav>

          {/* Contacto */}
          <address className="not-italic space-y-2 text-sm">
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4" />
              <div>
                Calle 25 #313 por calles 48 y 50<br />
                Col. Ampliación Revolución, Mérida, Yucatán, México.
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <a href="tel:+529999416923" className="hover:underline">+52 999 941 69 23</a>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <a href="mailto:contacto@sensei.com.mx" className="hover:underline">contacto@sensei.com.mx</a>
            </div>
            <div className="pt-2 text-xs muted">
              Horario restaurantes: Lun–Dom 1:00 pm – 11:00 pm
            </div>
          </address>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border/70 pt-4 text-xs md:flex-row">
          <p className="muted">
            © {year} Sensei. Todos los derechos reservados.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link href="/aviso-de-privacidad" className="muted hover:underline">
              Aviso de privacidad
            </Link>
            <span className="muted">·</span>
            <a
              href="https://agsolutions.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:underline"
              title="Visitar AG solutions dev"
            >
              Desarrollado por <strong>&nbsp;AG solutions dev</strong>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
