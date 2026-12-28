import type { Metadata } from "next";
import { Target, Eye, HeartHandshake, ShieldCheck, Lightbulb, Award, Building2 } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { BrandImage } from "@/components/ui/BrandImage";
import { CTABanner } from "@/components/sections/CTABanner";
import { SPECIALTIES } from "@/lib/data/team";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Conoce la historia, misión, visión, valores y equipo profesional de PRO INGEMA S.A.C., empresa cusqueña de ingeniería geotécnica fundada en 2019.",
};

const VALUES = [
  { icon: HeartHandshake, title: "Compromiso", description: "Con nuestros clientes, sus plazos y la calidad de cada informe técnico." },
  { icon: Award, title: "Calidad", description: "Procesos y ensayos ejecutados bajo normativa técnica vigente." },
  { icon: ShieldCheck, title: "Seguridad", description: "Protocolos de seguridad en campo y laboratorio en cada proyecto." },
  { icon: Lightbulb, title: "Innovación", description: "Actualización constante en métodos, equipos y tecnología." },
  { icon: Building2, title: "Responsabilidad", description: "Con el entorno, la sociedad y el desarrollo sostenible del país." },
];

export default function NosotrosPage() {
  return (
    <>
      <PageHero
        eyebrow="Nosotros"
        title="Ingeniería con identidad cusqueña, estándares nacionales"
        description="Más de 7 años construyendo confianza a través de la precisión técnica y el compromiso con cada proyecto."
      />

      <section className="bg-white py-24">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Nuestra Historia"
              title="Una empresa forjada por ingenieros cusqueños"
            />
            <div className="mt-6 space-y-5 text-base leading-relaxed text-brand-dark/70">
              <p>Fundada en 2019 por un equipo de jóvenes ingenieros cusqueños, PRO INGEMA S.A.C. nace con el propósito de brindar servicios técnicos especializados en el control de calidad de materiales de construcción, ensayos en las matrices de suelo, concreto y medio ambiente.</p>
              <p>En 2026, alcanza un importante hito al obtener la acreditación de INACAL con Registro N.° LE-317, bajo los requisitos de la NTP-ISO/IEC 17025:2017, respaldando su competencia técnica y la confiabilidad de sus resultados dentro del alcance acreditado.</p>
              <p>Nuestro compromiso con la calidad, la innovación y la mejora continua nos impulsa a brindar soluciones técnicas confiables para el desarrollo de proyectos a nivel nacional.</p>
            </div>
          </div>
          <Reveal>
            <BrandImage
              src="/brochure/img/edicion/equipo.jpg"
              alt="Equipo de PRO INGEMA durante un estudio de campo en los Andes"
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="mx-auto aspect-[4/5] w-full max-w-lg rounded-2xl"
            />
          </Reveal>
        </Container>
      </section>

      <section className="bg-[#f7f8f7] py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal className="group relative overflow-hidden rounded-2xl bg-brand-dark p-10 text-white">
              <div className="absolute inset-0 bg-blueprint-grid opacity-30" />
              <Target className="relative h-10 w-10 text-brand-green" strokeWidth={1.5} />
              <h3 className="relative mt-6 font-display text-2xl font-semibold">Misión</h3>
              <p className="relative mt-4 leading-relaxed text-white/70">
                Brindar servicios técnicos confiables y oportunos para todo tipo de proyectos y clientes, asegurando que los altos estándares de calidad se mantengan invariables en cada ensayo realizado.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="group relative overflow-hidden rounded-2xl bg-brand-green p-10 text-white">
              <div className="absolute inset-0 bg-blueprint-grid opacity-20" />
              <Eye className="relative h-10 w-10 text-white" strokeWidth={1.5} />
              <h3 className="relative mt-6 font-display text-2xl font-semibold">Visión</h3>
              <p className="relative mt-4 leading-relaxed text-white/90">
                Ser una empresa referente en el sur del país, reconocida por su compromiso, calidad profesional y experiencia.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-white py-24">
        <Container>
          <SectionHeading
            eyebrow="Lo Que Nos Define"
            title="Nuestros valores"
            align="center"
            className="mx-auto"
          />
          <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {VALUES.map((value) => (
              <RevealItem key={value.title}>
                <div className="flex h-full flex-col items-center rounded-2xl border border-black/5 p-6 text-center transition-colors hover:border-brand-green/40 hover:bg-brand-green/5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green-dark">
                    <value.icon className="h-6 w-6" strokeWidth={1.75} />
                  </div>
                  <h4 className="mt-4 font-display text-base font-semibold text-brand-dark">
                    {value.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-brand-dark/60">
                    {value.description}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      <section className="bg-[#f7f8f7] py-24">
        <Container>
          <SectionHeading eyebrow="Nuestro Equipo" title="Equipo profesional" />
          <div className="mt-10 grid items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <BrandImage
                src="/images/pro-ingema/equipo-laboratorio.jpg"
                alt="Equipo profesional de PRO INGEMA en el laboratorio de materiales"
                className="aspect-[4/3] w-full rounded-2xl"
                sizes="(min-width: 1024px) 45vw, 100vw"
              />
            </Reveal>
            <Reveal delay={0.15}>
              <p className="leading-relaxed text-brand-dark/75">
                Contamos con un equipo multidisciplinario de ingenieros, técnicos, analistas de laboratorio y profesionales especializados en mecánica de suelos, geología, cimentaciones, carreteras, canteras y medio ambiente.
              </p>
              <p className="mt-4 leading-relaxed text-brand-dark/75">
                Nuestro personal se encuentra capacitado y es evaluado continuamente conforme a los requisitos de la norma NTP-ISO/IEC 17025, garantizando competencia técnica, confiabilidad y calidad en los servicios que brindamos, respaldados por nuestra acreditación ante el INACAL.
              </p>
              <h3 className="mt-6 text-sm font-semibold text-brand-dark">Especialistas en</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {SPECIALTIES.map((specialty) => (
                  <li key={specialty} className="rounded-full bg-brand-green/10 px-3 py-1 text-sm text-green-900">
                    {specialty}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      <CTABanner />
    </>
  );
}
