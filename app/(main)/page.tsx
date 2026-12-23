import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Analytics } from "@/components/analytics/Analytics";
import { AboutSection } from "@/components/landing/AboutSection";
import { BlogSection } from "@/components/landing/BlogSection";
import { ClientSitesSection } from "@/components/landing/ClientSitesSection";
import { FaqSection, faqJsonLd } from "@/components/landing/FaqSection";
import { FinalCtaSection } from "@/components/landing/FinalCtaSection";
import Footer from "@/components/landing/Footer";
import { Hero } from "@/components/landing/Hero";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { IncludedSection } from "@/components/landing/IncludedSection";
import { MobileStickyCta } from "@/components/landing/MobileStickyCta";
import { Navbar } from "@/components/landing/Navbar";
import { PaybackCalculator } from "@/components/landing/PaybackCalculator";
import { ServicePricingSection } from "@/components/landing/ServicePricingSection";
import { TestimonialsSection } from "@/components/landing/TestimonialsSection";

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

export default function HomePage() {
  return (
    <div
      className="min-h-screen overflow-x-clip bg-[#F8FAFC] font-body text-slate-900"
      style={landingVars}
    >
      <Analytics />
      <Navbar />
      <main>
        <Hero />
        <ClientSitesSection />
        <HowItWorksSection />
        <IncludedSection />
        <ServicePricingSection />
        <PaybackCalculator />
        <TestimonialsSection />
        <AboutSection />
        <BlogSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <Footer />
      <MobileStickyCta />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </div>
  );
}
