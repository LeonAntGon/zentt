"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CtaButton } from "@/components/landing/CtaButton";
import { ZenttLogo } from "@/components/landing/ZenttLogo";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { label: "Clientes", href: "/#casos" },
  { label: "Cómo funciona", href: "/#como-funciona" },
  { label: "Precios", href: "/#precios" },
  { label: "Blog", href: "/blog" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur border-b border-border/50">
      <div className="container mx-auto flex items-center justify-between h-16 px-4 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            href="/"
            aria-label="Zentt"
            className="inline-flex h-11 shrink-0 items-center leading-none"
          >
            <ZenttLogo className="h-10 w-auto aspect-[290/130]" />
          </Link>
        </div>

        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={`${link.label}-${link.href}`}
              href={link.href}
              className="inline-flex min-h-11 items-center px-3 text-sm font-medium text-foreground/80 lg:px-4 hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="ml-auto hidden md:flex items-center gap-3 lg:ml-0">
          <Button variant="nav-ghost" size="sm" className="hidden h-11 lg:inline-flex" asChild>
            <Link href="/login">Iniciar Sesión</Link>
          </Button>
          <CtaButton className="min-h-11 px-5 text-sm" />
        </div>

        <div className="flex items-center gap-2 md:ml-3 lg:hidden">
          <button
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-foreground transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-border px-4 pb-4 space-y-2">
          {navLinks.map((link) => (
            <a
              key={`m-${link.label}`}
              href={link.href}
              className="flex min-h-11 items-center rounded-xl px-4 text-sm font-medium text-foreground/70 hover:bg-slate-50 hover:text-foreground"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="flex flex-col gap-2 pt-2">
            <Button variant="outline" className="hidden h-11 lg:inline-flex" asChild>
              <Link href="/login">Iniciar Sesión</Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
