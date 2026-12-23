import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/landing/Navbar";
import { AcmeHero } from "@/components/landing/AcmeHero";
import { IntegrationsMarquee } from "@/components/landing/IntegrationsMarquee";
import { ClientSitesSection } from "@/components/landing/ClientSitesSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import { TestimonialsSection } from "@/components/landing/TestimonialsSection";
import { HowWeWorkSection } from "@/components/landing/HowWeWorkSection";
import { PaybackCalculator } from "@/components/landing/PaybackCalculator";
import ServicePricingSection from "@/components/landing/ServicePricingSection";
import { BlogSection } from "@/components/landing/BlogSection";
import { FaqSection } from "@/components/landing/FaqSection";
import { FinalCtaSection } from "@/components/landing/FinalCtaSection";
import { MobileStickyCta } from "@/components/landing/MobileStickyCta";
import Footer from "@/components/landing/Footer";
import { Analytics } from "@/components/analytics/Analytics";
import { FontVars } from "@/components/FontVars";
import { LandingMotion } from "@/components/landing/LandingMotion";
import { plusJakarta } from "@/lib/fonts/plusJakarta";

export const metadata: Metadata = {
  title: "Zentt — Páginas de reservas directas para alojamientos",
  description:
    "Te armo la web de reservas directas de tu alojamiento, conectada a WhatsApp. Pedí tu muestra gratis. Pago único, sin comisiones ni mensualidades.",
  alternates: { canonical: "/" },
};

/**
 * Solo en la landing: gris secundario más oscuro (contraste AA holgado sobre
 * blanco y #F8FAFC). No afecta al blog, login ni panel.
 */
const landingVars = {
  "--muted-foreground": "215 25% 30%",
} as CSSProperties;

export const revalidate = 300;

export default function HomePage() {
  return (
    <div
      className="min-h-screen overflow-x-clip bg-white font-prose text-slate-900 [&>footer]:font-body [&>nav]:font-body"
      style={landingVars}
    >
      {/* Plus Jakarta Sans para el texto corrido de la landing */}
      <FontVars vars={{ "--font-prose": plusJakarta.style.fontFamily }} />
      <Analytics />
      <LandingMotion>
        <Navbar />
        {/* Hero → franja de confianza + precio de lanzamiento → video */}
        <AcmeHero />
        <IntegrationsMarquee />
        <ClientSitesSection />
        <FeaturesSection />
        <TestimonialsSection />
        <HowWeWorkSection />
        <PaybackCalculator />
        <ServicePricingSection />
        <BlogSection />
        <FaqSection />
        <FinalCtaSection />
        <Footer />
        <MobileStickyCta />
      </LandingMotion>
    </div>
  );
}
