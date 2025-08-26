import type { Metadata } from "next";
import FranquiciasView from "./FranquiciasView";

export const metadata: Metadata = {
  title: "Franquicias — Sensei",
  description:
    "Únete a la familia Sensei. Modelo probado con manuales, capacitación, soporte 365 y auditorías. Solicita información de franquicias.",
  alternates: { canonical: "/franquicias" },
  openGraph: {
    title: "Franquicias — Sensei",
    description:
      "Únete a la familia Sensei. Modelo probado con manuales, capacitación, soporte 365 y auditorías.",
    url: "https://example.com/franquicias",
    images: [{ url: "/franquicia.jpg", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <FranquiciasView />;
}
