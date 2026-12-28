export const PHONES = [
  { label: "958 094 161", number: "51958094161" },
  { label: "974 260 151", number: "51974260151" },
  { label: "983 839 329", number: "51983839329" },
] as const;

export function whatsappLink(number: string) {
  const message = "Hola PRO INGEMA, quisiera solicitar información sobre sus servicios de ingeniería y geotecnia.";
  return "https://wa.me/" + number + "?text=" + encodeURIComponent(message);
}

export const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://www.facebook.com/search/pages/?q=PRO%20INGEMA%20S.A.C.%20Cusco" },
  { label: "TikTok", href: "https://www.tiktok.com/search/user?q=PRO%20INGEMA%20S.A.C." },
] as const;

export const FEEDBACK = "mailto:servicioalcliente@proingemasac.com?subject=Quejas%20y%20sugerencias";

export const COMPANY = {
  legalName: "PRO INGEMA S.A.C.",
  fullName: "Profesional en Ingeniería, Geotecnia y Materiales S.A.C.",
  shortName: "PRO INGEMA",
  ruc: "20604572321",
  foundedYear: 2019,
  location: "Cusco, Perú",
  phone: PHONES[0].label,
  phoneHref: "+" + PHONES[0].number,
  email: "proingemasac@gmail.com",
  address: "A.V. San Antonio E-6-4, San Sebastián – Cusco",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/servicios", label: "Servicios" },
  { href: "/geotecnia", label: "Geotecnia" },
  { href: "/laboratorio", label: "Laboratorio" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/clientes", label: "Clientes" },
  { href: "/galeria", label: "Galería" },
  { href: "/blog", label: "Noticias" },
  { href: "/contacto", label: "Contacto" },
] as const;

export const SITE_URL = "https://www.proingema.com";
