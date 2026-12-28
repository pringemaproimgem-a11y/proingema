"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { BrandImage } from "@/components/ui/BrandImage";
import { getFieldPhotosByPlacement } from "@/lib/data/gallery";

const HOME_HERO_PHOTO = getFieldPhotosByPlacement("home-hero")[0];

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-brand-dark pb-20 pt-40 sm:pt-44">
      <motion.div
        className="absolute inset-0"
        animate={{ scale: reduceMotion ? 1 : 1.12 }}
        transition={{ duration: 18, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
      >
        <BrandImage
          src={HOME_HERO_PHOTO.image}
          alt={HOME_HERO_PHOTO.alt}
          priority
          sizes="100vw"
          className="h-full w-full"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#031c13]/95 via-[#041b13]/70 to-[#041b13]/20" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/15 to-black/45" />

      <Container className="relative">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4 flex items-center gap-3 text-sm font-semibold tracking-[0.22em] text-[#a9ed8a]"
          >
            <span className="h-0.5 w-10 bg-current" />
            BIENVENIDOS AL
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white text-balance sm:text-5xl lg:text-6xl"
          >
            <span className="block text-[0.72em] leading-tight">LABORATORIO DE ENSAYO</span>
            <span className="mt-2 block text-[#a9ed8a]">PRO INGEMA S.A.C.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-5 text-lg leading-relaxed text-white sm:text-xl"
          >
            Expertos en geología, geotecnia y medio ambiente.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <img
              src="/images/pro-ingema/certificaciones/inacal.png"
              alt="Acreditación INACAL"
              className="h-12 w-auto rounded-lg bg-white/95 p-2 object-contain shadow-sm sm:h-14"
            />
            <img
              src="/images/pro-ingema/certificaciones/iso-17025.jpg"
              alt="Certificación ISO/IEC 17025"
              className="h-12 w-auto rounded-lg bg-white/95 p-2 object-contain shadow-sm sm:h-14"
            />
            <p className="text-sm leading-relaxed text-white sm:text-base">
              Acreditado ante el INACAL con la ISO/IEC 17025:2017
              <strong className="block text-[#a9ed8a]">Registro N.° LE-317</strong>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <Button
              href="/contacto"
              size="lg"
              icon={
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              }
            >
              Solicitar Cotización
            </Button>
            <Button href="/servicios" variant="outline" size="lg">
              Ver Servicios
            </Button>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
