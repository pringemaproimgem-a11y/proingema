import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { COMPANY, NAV_LINKS, PHONES, SOCIAL_LINKS, FEEDBACK } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { BrandLogo } from "@/components/ui/BrandLogo";

const SERVICE_LINKS = [
  { href: "/servicios", label: "Estudios Geotécnicos" },
  { href: "/servicios", label: "Mecánica de Suelos" },
  { href: "/servicios", label: "Estudios Geológicos" },
  { href: "/servicios", label: "Estudios Ambientales" },
  { href: "/laboratorio", label: "Laboratorio de Suelos" },
  { href: "/laboratorio", label: "Laboratorio de Concreto y Asfalto" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-dark text-white">
      <div className="pointer-events-none absolute inset-0 bg-blueprint-grid opacity-30" />
      <Container className="relative py-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="inline-flex" aria-label="Ir al inicio de PRO INGEMA">
              <BrandLogo placement="footer" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              {COMPANY.fullName}. Soluciones integrales en geotecnia, estudios de
              suelos, laboratorio de materiales y consultoría de ingeniería desde{" "}
              {COMPANY.foundedYear}.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              {SOCIAL_LINKS.map(({ label, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  title={"Buscar PRO INGEMA en " + label}
                  className="rounded-full border border-white/25 px-4 py-2 hover:border-brand-green">
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-white/90">
              Navegación
            </p>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-brand-green"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-white/90">
              Servicios
            </p>
            <ul className="mt-5 space-y-3">
              {SERVICE_LINKS.map((link, i) => (
                <li key={i}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-brand-green"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-white/90">
              Contacto
            </p>
            <ul className="mt-5 space-y-4 text-sm text-white/60">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" />
                {COMPANY.address}
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-brand-green" />
                <div className="grid gap-2">
                  {PHONES.map(({ label, number }) => (
                    <a key={number} href={"tel:+" + number} className="hover:text-brand-green">{label}</a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-brand-green" />
                <a href={`mailto:${COMPANY.email}`} className="hover:text-brand-green">
                  {COMPANY.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} PRO INGEMA S.A.C. — RUC {COMPANY.ruc}. Todos los derechos reservados.
          </p>
          <a href={FEEDBACK} className="text-white/80 hover:text-brand-green">Quejas y sugerencias</a>
        </div>
      </Container>
    </footer>
  );
}
