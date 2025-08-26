"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import MenuHighlights from "@/components/MenuHighlights";
import Locations from "@/components/Locations";
import FranchiseSection from "@/components/FranchiseSection";
import Footer from "@/components/Footer";
import AboutSensei from "@/components/AboutSensei";
import OrderOnline from "@/components/OrderOnline";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="overflow-x-hidden">
        <Hero />
        <Section id="menu" title="Algunos de nuestros platillos" subtitle="Clásicos y rollos de temporada">
          <MenuHighlights />
        </Section>
        <Section id="sucursales" title="Sucursales" subtitle="Encuéntranos cerca de ti">
          <Locations />
        </Section>
        <Section id="pedidos" title="Pedidos en línea">
          <OrderOnline />
        </Section>
        <Section id="franquicias" title="Franquicias">
          <FranchiseSection />
        </Section>
        <Section id="sobre" title="Sobre Sensei">
          <AboutSensei />
        </Section>
      </main>
    </>
  );
}
