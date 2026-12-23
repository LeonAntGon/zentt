import type { Metadata } from "next";
import { LegalDocumentLayout } from "@/components/legal/LegalDocumentLayout";
import { termsSections } from "@/components/legal/legal-content";

export const metadata: Metadata = {
  title: "Términos y Condiciones de Uso | Zentt",
  description:
    "Términos que regulan el acceso y uso del software de gestión y creación de páginas web de Zentt.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalDocumentLayout
      title="Términos y Condiciones de Uso"
      updatedAt="23 de diciembre de 2026"
      intro="Estos Términos regulan el acceso y uso del software de gestión y creación de páginas web Zentt, operado por Leonardo Antonio González desde la República Argentina."
      sections={termsSections}
    />
  );
}
