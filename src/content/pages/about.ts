import type { LocalizedCorePageDefinition } from "@/lib/page-registry";

/**
 * About (Editorial template). Derived from the protected React/MUI
 * prototype's `AboutPage.tsx` structure (hero, story/approach panel, value
 * cards, process recap, CTA). No unverified history, scale, certifications, testimonials, or
 * metrics are included; only publicly-safe, portfolio-appropriate copy.
 */
const heroImage = { src: "/images/about-hero.webp", width: 1600, height: 1200 };

export const aboutContent: LocalizedCorePageDefinition = {
  es: {
    routeKey: "about",
    template: "editorial",
    seo: {
      title: "Nosotros | BM Envíos",
      description:
        "Conoce a BM Envíos: envíos y casillero en Miami hacia Venezuela, Colombia y Costa Rica, con atención bilingüe en cada paso.",
    },
    hero: {
      eyebrow: "Quiénes somos",
      title: "Un equipo enfocado en tu envío",
      body: "Acompañamos tu envío desde la cotización hasta la entrega, con atención en español e inglés y opciones según tu destino.",
      image: { ...heroImage, alt: "" },
      primaryAction: { labelKey: "actions.requestQuote", routeKey: "quote" },
      secondaryAction: { labelKey: "actions.seeServices", routeKey: "services" },
    },
    sections: [
      {
        kind: "text",
        heading: "Nuestro enfoque",
        lead: "Simplificamos el envío desde Estados Unidos.",
        paragraphs: [
          "BM Envíos conecta tus compras y envíos desde Estados Unidos con Venezuela, Colombia y Costa Rica, combinando un casillero propio en Miami con opciones de envío aéreo, marítimo y puerta a puerta.",
          "Cada destino tiene sus propias condiciones y requisitos, por lo que te acompañamos con información clara y soporte bilingüe durante todo el proceso.",
        ],
        image: { ...heroImage, alt: "Equipo de BM Envíos preparando envíos" },
        variant: "panel",
      },
      {
        kind: "text",
        heading: "Lo que nos importa",
        lead: "Tres principios guían cómo trabajamos.",
        paragraphs: [],
        variant: "card",
      },
      {
        kind: "cardGrid",
        heading: "",
        cards: [
          {
            routeKey: "faq",
            title: "Atención cercana",
            description: "Soporte bilingüe por WhatsApp, SMS o llamada durante tu proceso de envío.",
            actionLabelKey: "actions.learnMore",
          },
          {
            routeKey: "services",
            title: "Opciones según tu envío",
            description: "Servicio aéreo, marítimo, puerta a puerta y casillero, según lo que necesites enviar.",
            actionLabelKey: "actions.learnMore",
          },
          {
            routeKey: "countries",
            title: "Cobertura en tres destinos",
            description: "Presencia en Venezuela, Colombia y Costa Rica, con condiciones propias por país.",
            actionLabelKey: "actions.learnMore",
          },
        ],
      },
      {
        kind: "process",
        heading: "Tu envío en tres pasos",
        steps: [
          { number: "01", title: "Cotiza o crea tu casillero", description: "Selecciona el servicio y destino que necesitas." },
          { number: "02", title: "Envía tus compras o carga a Miami", description: "Identifica tus paquetes con los datos de tu casillero." },
          { number: "03", title: "Coordinamos el despacho y la entrega", description: "Consulta la modalidad disponible para tu destino." },
        ],
      },
    ],
    cta: {
      heading: "Cuéntanos qué necesitas enviar",
      body: "Cotiza tu envío o crea tu casillero según tu próximo paso.",
      primaryAction: { labelKey: "actions.quoteMyShipment", routeKey: "quote" },
      secondaryAction: { labelKey: "actions.createMailbox", routeKey: "registration" },
    },
  },
  en: {
    routeKey: "about",
    template: "editorial",
    seo: {
      title: "About Us | BM Envios",
      description:
        "Get to know BM Envios: shipping and a Miami mailbox to Venezuela, Colombia, and Costa Rica, with bilingual support at every step.",
    },
    hero: {
      eyebrow: "Who we are",
      title: "A team focused on your shipment",
      body: "We support your shipment from quote to delivery, with support in English and Spanish and options based on your destination.",
      image: { ...heroImage, alt: "" },
      primaryAction: { labelKey: "actions.requestQuote", routeKey: "quote" },
      secondaryAction: { labelKey: "actions.seeServices", routeKey: "services" },
    },
    sections: [
      {
        kind: "text",
        heading: "Our approach",
        lead: "We simplify shipping from the United States.",
        paragraphs: [
          "BM Envios connects your purchases and shipments from the United States with Venezuela, Colombia, and Costa Rica, combining your own Miami mailbox with air, ocean, and door-to-door shipping options.",
          "Every destination has its own conditions and requirements, so we support you with clear information and bilingual support throughout the process.",
        ],
        image: { ...heroImage, alt: "BM Envios team preparing shipments" },
        variant: "panel",
      },
      {
        kind: "text",
        heading: "What matters to us",
        lead: "Three principles guide how we work.",
        paragraphs: [],
        variant: "card",
      },
      {
        kind: "cardGrid",
        heading: "",
        cards: [
          {
            routeKey: "faq",
            title: "Attentive support",
            description: "Bilingual support via WhatsApp, SMS, or phone throughout your shipping process.",
            actionLabelKey: "actions.learnMore",
          },
          {
            routeKey: "services",
            title: "Options for your shipment",
            description: "Air, ocean, door-to-door, and mailbox service, depending on what you need to ship.",
            actionLabelKey: "actions.learnMore",
          },
          {
            routeKey: "countries",
            title: "Coverage across three destinations",
            description: "Presence in Venezuela, Colombia, and Costa Rica, each with its own country-specific conditions.",
            actionLabelKey: "actions.learnMore",
          },
        ],
      },
      {
        kind: "process",
        heading: "Your shipment in three steps",
        steps: [
          { number: "01", title: "Quote or create your mailbox", description: "Select the service and destination you need." },
          { number: "02", title: "Send your purchases or cargo to Miami", description: "Identify your packages with your mailbox details." },
          { number: "03", title: "We coordinate dispatch and delivery", description: "Check the available mode for your destination." },
        ],
      },
    ],
    cta: {
      heading: "Tell us what you need to ship",
      body: "Quote your shipment or create your mailbox for your next step.",
      primaryAction: { labelKey: "actions.quoteMyShipment", routeKey: "quote" },
      secondaryAction: { labelKey: "actions.createMailbox", routeKey: "registration" },
    },
  },
};
