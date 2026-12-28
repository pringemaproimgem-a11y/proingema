"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone, FileText } from "lucide-react";
import { NAV_LINKS, COMPANY, PHONES, FEEDBACK, SOCIAL_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "bg-brand-dark/95 shadow-lg shadow-black/10 backdrop-blur-md"
          : "bg-gradient-to-b from-brand-dark/70 to-transparent",
      )}
    >
      <div className="border-b border-white/15 bg-black/25">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-2 text-xs text-white/90 sm:px-8 lg:px-10">
          <div className="flex items-center gap-3 sm:gap-5">
            <Phone className="h-3.5 w-3.5" />
            {PHONES.slice(0, 2).map(({ label, number }, index) => (
              <a key={number} href={"tel:+" + number} className={cn("hover:underline", index ? "hidden md:inline" : "font-semibold")}>
                {label}
              </a>
            ))}
            <a href={"mailto:" + COMPANY.email} className="hidden hover:underline lg:inline">{COMPANY.email}</a>
            <span className="hidden xl:inline">RUC {COMPANY.ruc}</span>
          </div>
          <div className="flex items-center gap-5">
            {SOCIAL_LINKS.map(({ label, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                className="hidden hover:underline sm:inline" title={"Buscar PRO INGEMA en " + label}>
                {label}
              </a>
            ))}
            <a href={FEEDBACK} className="hover:underline">Quejas y sugerencias</a>
          </div>
        </div>
      </div>

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8 lg:px-10">
        <Link href="/" className="flex shrink-0 items-center rounded-lg bg-white p-1" aria-label="Ir al inicio de PRO INGEMA">
          <BrandLogo placement="navbar" />
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative rounded-full px-2 py-2 text-xs xl:px-3 xl:text-sm font-medium transition-colors",
                  active ? "text-white" : "text-white/65 hover:text-white",
                )}
              >
                {active ? (
                  <span className="absolute inset-0 rounded-full bg-white/10" />
                ) : null}
                <span className="relative">{link.label}</span>
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="/brochure/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2.5 text-sm font-semibold text-white/90 transition-all hover:-translate-y-0.5 hover:border-white/50 hover:text-white"
          >
            <FileText className="h-4 w-4" />
            Brochure
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-white lg:hidden"
          aria-expanded={open}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-white/10 lg:hidden"
          >
            <div className="flex max-h-[calc(100dvh-150px)] flex-col gap-1 overflow-y-auto px-5 py-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  onClick={() => setOpen(false)}
                  href={link.href}
                  className={cn(
                    "rounded-lg px-4 py-3 text-sm font-medium",
                    pathname === link.href
                      ? "bg-white/10 text-white"
                      : "text-white/70",
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="/brochure/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center justify-center gap-1.5 rounded-lg border border-white/20 px-4 py-3 text-center text-sm font-semibold text-white/85"
              >
                <FileText className="h-4 w-4" />
                Ver Brochure
              </a>
              <div className="flex justify-center gap-6 py-3 text-sm text-white sm:hidden">
                {SOCIAL_LINKS.map(({ label, href }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
                ))}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
