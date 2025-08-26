import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// 👇 importa tus componentes (Navbar es client, pero puede usarse aquí)
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sensei Next — Sushi & Roll",
  description: "Cadena de sushi con menú indexable, sucursales y franquicias.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Sensei Next — Sushi & Roll",
    description: "Sushi fresco, ambiente casual. Pide en línea o visita sucursales.",
    url: "https://example.com",
    siteName: "Sensei Next",
    images: [{ url: "/hero.jpg", width: 1200, height: 630, alt: "Hero sushi" }],
    locale: "es_MX",
    type: "website",
  },
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const restaurantLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "Sensei Next",
    image: ["/hero.jpg"],
    servesCuisine: ["Sushi", "Japonesa"],
    address: { "@type": "PostalAddress", addressCountry: "MX" },
    url: "https://example.com",
    telephone: "+52 999 000 0000",
  };

  return (
    <html lang="es">
      <body className={`${inter.className} bg-background text-foreground`}>
        {/* Navbar global */}
        <Navbar />

        {/* Contenido de cada página.
            Si tu Navbar es fixed, puedes dar un padding-top global si quieres: pt-20 */}
        <main>{children}</main>

        {/* Footer global */}
        <Footer />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantLd) }}
        />
      </body>
    </html>
  );
}
