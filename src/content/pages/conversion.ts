import type { LocalizedConversionPageDefinition } from "@/lib/page-registry";

/**
 * Conversion content (quote, contact, registration). Every page
 * here always renders `{ index: false, follow: false, nocache: true }`
 * (`indexing: "always-noindex"` at the call site in the catch-all route),
 * and its form is a purely local, in-browser demonstration. No invented
 * contact details, rates, schedules, or operational promises appear
 * anywhere in this file.
 */

const quoteHeroImage = { src: "/images/quote-hero.webp", width: 1600, height: 900 };
const contactHeroImage = { src: "/images/contact-hero.webp", width: 1600, height: 900 };
const registrationHeroImage = { src: "/images/registration-hero.webp", width: 1600, height: 900 };

export const quoteContent: LocalizedConversionPageDefinition = {
  es: {
    routeKey: "quote",
    template: "conversion",
    variant: "quote",
    seo: {
      title: "Cotizar envío (demostración) | BM Envíos",
      description:
        "Prueba el formulario de cotización de BM Envíos. Esta es una demostración de portafolio: no envía ni almacena la información que escribas.",
    },
    breadcrumb: [
      { labelKey: "navigation.home", routeKey: "home" },
      { labelKey: "breadcrumbs.quote", routeKey: "quote", current: true },
    ],
    hero: {
      eyebrow: "Demostración de portafolio",
      title: "Cotiza tu envío",
      body: "Prueba cómo funcionaría un formulario de cotización: selecciona destino y servicio, y recorre la validación e interacción de principio a fin.",
      image: { ...quoteHeroImage, alt: "" },
    },
    infoPanel: {
      heading: "Qué encontrarás en esta demostración",
      paragraphs: [
        "El formulario valida cada campo en tu navegador y muestra el resultado de la interacción sin conectarse a ningún sistema externo.",
        "Puedes revisar la disponibilidad general de servicios y destinos en las secciones de Servicios y Países del sitio.",
      ],
    },
  },
  en: {
    routeKey: "quote",
    template: "conversion",
    variant: "quote",
    seo: {
      title: "Get a quote (demo) | BM Envios",
      description: "Try BM Envios' quote form. This is a portfolio demonstration: it does not send or store the information you enter.",
    },
    breadcrumb: [
      { labelKey: "navigation.home", routeKey: "home" },
      { labelKey: "breadcrumbs.quote", routeKey: "quote", current: true },
    ],
    hero: {
      eyebrow: "Portfolio demonstration",
      title: "Get a shipping quote",
      body: "Try how a quote form would work: pick a destination and service, and walk through validation and interaction end to end.",
      image: { ...quoteHeroImage, alt: "" },
    },
    infoPanel: {
      heading: "What this demonstration covers",
      paragraphs: [
        "The form validates each field in your browser and shows the outcome of the interaction without connecting to any external system.",
        "You can review general service and destination availability in the Services and Countries sections of the site.",
      ],
    },
  },
};

export const contactContent: LocalizedConversionPageDefinition = {
  es: {
    routeKey: "contact",
    template: "conversion",
    variant: "contact",
    seo: {
      title: "Contacto (demostración) | BM Envíos",
      description: "Prueba el formulario de contacto de BM Envíos. Esta es una demostración de portafolio: no envía ni almacena tu información.",
    },
    breadcrumb: [
      { labelKey: "navigation.home", routeKey: "home" },
      { labelKey: "breadcrumbs.contact", routeKey: "contact", current: true },
    ],
    hero: {
      eyebrow: "Demostración de portafolio",
      title: "Escríbenos (demostración)",
      body: "Prueba la interacción de un formulario de contacto local, con validación y estados de éxito o error, sin canales de contacto activos.",
      image: { ...contactHeroImage, alt: "" },
    },
    infoPanel: {
      heading: "Sobre esta demostración",
      paragraphs: [
        "El formulario procesa tu interacción únicamente en tu navegador, como ejemplo de validación y manejo de estado accesible.",
      ],
    },
  },
  en: {
    routeKey: "contact",
    template: "conversion",
    variant: "contact",
    seo: {
      title: "Contact (demo) | BM Envios",
      description: "Try BM Envios' contact form. This is a portfolio demonstration: it does not send or store your information.",
    },
    breadcrumb: [
      { labelKey: "navigation.home", routeKey: "home" },
      { labelKey: "breadcrumbs.contact", routeKey: "contact", current: true },
    ],
    hero: {
      eyebrow: "Portfolio demonstration",
      title: "Reach out (demo)",
      body: "Try the interaction of a local contact form, with validation and success/error states, without any active contact channel.",
      image: { ...contactHeroImage, alt: "" },
    },
    infoPanel: {
      heading: "About this demonstration",
      paragraphs: ["The form processes your interaction only in your browser, as an example of accessible validation and state handling."],
    },
  },
};

export const registrationContent: LocalizedConversionPageDefinition = {
  es: {
    routeKey: "registration",
    template: "conversion",
    variant: "registration",
    seo: {
      title: "Registro de casillero (demostración) | BM Envíos",
      description:
        "Prueba el formulario de registro de casillero de BM Envíos. Esta es una demostración de portafolio: no crea un casillero real.",
    },
    breadcrumb: [
      { labelKey: "navigation.home", routeKey: "home" },
      { labelKey: "breadcrumbs.registration", routeKey: "registration", current: true },
    ],
    hero: {
      eyebrow: "Demostración de portafolio",
      title: "Registra tu casillero (demostración)",
      body: "Recorre el formulario de registro de casillero: datos básicos, validación en tiempo real y confirmación local, sin crear un casillero real.",
      image: { ...registrationHeroImage, alt: "" },
    },
    infoPanel: {
      heading: "Qué encontrarás en esta demostración",
      paragraphs: [
        "El formulario no solicita documento de identidad, contraseña, datos de pago ni carga de archivos: solo datos de contacto básicos.",
        "Ningún casillero real se crea a partir de esta demostración.",
      ],
    },
  },
  en: {
    routeKey: "registration",
    template: "conversion",
    variant: "registration",
    seo: {
      title: "Mailbox registration (demo) | BM Envios",
      description: "Try BM Envios' mailbox registration form. This is a portfolio demonstration: it does not create a real mailbox.",
    },
    breadcrumb: [
      { labelKey: "navigation.home", routeKey: "home" },
      { labelKey: "breadcrumbs.registration", routeKey: "registration", current: true },
    ],
    hero: {
      eyebrow: "Portfolio demonstration",
      title: "Register your mailbox (demo)",
      body: "Walk through the mailbox registration form: basic details, real-time validation, and a local confirmation, without creating a real mailbox.",
      image: { ...registrationHeroImage, alt: "" },
    },
    infoPanel: {
      heading: "What this demonstration covers",
      paragraphs: [
        "The form never asks for an identity document, password, payment data, or a file upload -- only basic contact details.",
        "No real mailbox is created from this demonstration.",
      ],
    },
  },
};
