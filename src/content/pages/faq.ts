import type { LocalizedCorePageDefinition } from "@/lib/page-registry";

/**
 * FAQ (Faq template). Reuses/generalizes the Home FaqAccordion Client
 * Component -- the only core-page template needing an interactive boundary.
 */
const heroImage = { src: "/images/faq-hero.webp", width: 1600, height: 1999 };

export const faqContent: LocalizedCorePageDefinition = {
  es: {
    routeKey: "faq",
    template: "faq",
    seo: {
      title: "Preguntas frecuentes | BM Envíos",
      description: "Resuelve tus dudas sobre casillero, servicios, costos y restricciones de envío con BM Envíos.",
    },
    breadcrumb: [{ labelKey: "navigation.home", routeKey: "home" }, { labelKey: "navigation.faq", current: true }],
    hero: {
      eyebrow: "Ayuda",
      title: "Preguntas frecuentes",
      body: "Encuentra respuestas sobre casillero, servicios, costos y restricciones de envío.",
      image: { ...heroImage, alt: "" },
      primaryAction: { labelKey: "actions.requestQuote", routeKey: "quote" },
    },
    sections: [
      {
        kind: "faqGroup",
        heading: "Preguntas frecuentes",
        items: [
          {
            id: "faq-page-1",
            question: "¿Cómo creo un casillero?",
            answer:
              "Regístrate en línea con tus datos básicos para obtener una dirección de casillero en Miami; con ella puedes identificar tus compras y envíos.",
          },
          {
            id: "faq-page-2",
            question: "¿Qué servicios están disponibles para mi destino?",
            answer:
              "Los servicios disponibles varían según el país de destino. Consulta la sección de países para conocer las opciones vigentes para Venezuela, Colombia y Costa Rica.",
          },
          {
            id: "faq-page-3",
            question: "¿Cómo se calculan los costos de envío?",
            answer: "Los costos se calculan según el peso, las dimensiones y el destino del envío. Solicita una cotización para conocer el valor exacto de tu caso.",
          },
          {
            id: "faq-page-4",
            question: "¿Qué artículos están restringidos o prohibidos?",
            answer:
              "Existen artículos restringidos o prohibidos según normativas de aduana y del país de destino. Contáctanos para validar tu caso específico antes de enviar.",
          },
          {
            id: "faq-page-5",
            question: "¿Está disponible la entrega puerta a puerta?",
            answer: "La entrega puerta a puerta está disponible según el destino. Consulta la cobertura vigente para tu país al momento de cotizar.",
          },
          {
            id: "faq-page-6",
            question: "¿Qué es la consolidación y el almacén?",
            answer:
              "Es la posibilidad de agrupar varias compras en un mismo envío y almacenarlas temporalmente en nuestro centro en Miami. Consulta las condiciones vigentes antes de registrarte.",
          },
          {
            id: "faq-page-7",
            question: "¿Cómo contacto a soporte?",
            answer: "Puedes escribirnos por WhatsApp, SMS o llamada; nuestro equipo bilingüe te atenderá según el canal disponible.",
          },
        ],
      },
    ],
    cta: {
      heading: "¿No encontraste tu respuesta?",
      body: "Cotiza tu envío o crea tu casillero para resolver tu caso específico.",
      primaryAction: { labelKey: "actions.quoteMyShipment", routeKey: "quote" },
      secondaryAction: { labelKey: "actions.createMailbox", routeKey: "registration" },
    },
  },
  en: {
    routeKey: "faq",
    template: "faq",
    seo: {
      title: "FAQ | BM Envios",
      description: "Get answers about mailbox, services, costs, and shipping restrictions with BM Envios.",
    },
    breadcrumb: [{ labelKey: "navigation.home", routeKey: "home" }, { labelKey: "navigation.faq", current: true }],
    hero: {
      eyebrow: "Help",
      title: "Frequently asked questions",
      body: "Find answers about mailbox, services, costs, and shipping restrictions.",
      image: { ...heroImage, alt: "" },
      primaryAction: { labelKey: "actions.requestQuote", routeKey: "quote" },
    },
    sections: [
      {
        kind: "faqGroup",
        heading: "Frequently asked questions",
        items: [
          {
            id: "faq-page-1",
            question: "How do I create a mailbox?",
            answer: "Register online with your basic details to get a mailbox address in Miami; use it to identify your purchases and shipments.",
          },
          {
            id: "faq-page-2",
            question: "What services are available for my destination?",
            answer: "Available services vary by destination country. See the countries section for the current options for Venezuela, Colombia, and Costa Rica.",
          },
          {
            id: "faq-page-3",
            question: "How are shipping costs calculated?",
            answer: "Costs are calculated based on the weight, dimensions, and destination of the shipment. Request a quote for the exact value of your case.",
          },
          {
            id: "faq-page-4",
            question: "What items are restricted or prohibited?",
            answer: "Some items are restricted or prohibited under customs regulations and destination-country rules. Contact us to confirm your specific case before shipping.",
          },
          {
            id: "faq-page-5",
            question: "Is door-to-door delivery available?",
            answer: "Door-to-door delivery is available depending on the destination. Check current coverage for your country when you request a quote.",
          },
          {
            id: "faq-page-6",
            question: "What is consolidation and storage?",
            answer:
              "It is the option to group several purchases into a single shipment and temporarily store them at our Miami hub. Review current conditions before registering.",
          },
          {
            id: "faq-page-7",
            question: "How do I contact support?",
            answer: "You can reach us via WhatsApp, SMS, or phone; our bilingual team will assist you through the available channel.",
          },
        ],
      },
    ],
    cta: {
      heading: "Didn't find your answer?",
      body: "Quote your shipment or create your mailbox to resolve your specific case.",
      primaryAction: { labelKey: "actions.quoteMyShipment", routeKey: "quote" },
      secondaryAction: { labelKey: "actions.createMailbox", routeKey: "registration" },
    },
  },
};
