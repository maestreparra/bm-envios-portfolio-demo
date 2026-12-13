import type { LocalizedCorePageDefinition } from "@/lib/page-registry";

/**
 * How It Works (Process template). No transit-time promise, price,
 * schedule, or customs guarantee.
 */
const heroImage = { src: "/images/how-it-works-hero.webp", width: 1600, height: 1067 };

export const howItWorksContent: LocalizedCorePageDefinition = {
  es: {
    routeKey: "how_it_works",
    template: "process",
    seo: {
      title: "Cómo funciona | BM Envíos",
      description: "Conoce el proceso de envío de BM Envíos, desde tu cotización o casillero hasta el despacho y la entrega.",
    },
    breadcrumb: [{ labelKey: "navigation.home", routeKey: "home" }, { labelKey: "navigation.howItWorks", current: true }],
    hero: {
      eyebrow: "El proceso",
      title: "Cómo funciona tu envío",
      body: "Conoce los pasos generales para enviar con BM Envíos, desde la cotización hasta la entrega.",
      image: { ...heroImage, alt: "" },
      primaryAction: { labelKey: "actions.requestQuote", routeKey: "quote" },
      secondaryAction: { labelKey: "actions.seeServices", routeKey: "services" },
    },
    sections: [
      {
        kind: "process",
        heading: "Tu envío en tres pasos",
        steps: [
          { number: "01", title: "Cotiza o crea tu casillero", description: "Selecciona el servicio y destino que necesitas." },
          { number: "02", title: "Envía tus compras o carga a Miami", description: "Identifica tus paquetes con los datos de tu casillero." },
          { number: "03", title: "Coordinamos el despacho y la entrega", description: "Consulta la modalidad disponible para tu destino." },
        ],
      },
      {
        kind: "cardGrid",
        heading: "Temas relacionados",
        intro: "Revisa estos temas antes de tu próximo envío.",
        cards: [
          {
            routeKey: "services",
            actionLabelKey: "actions.exploreTopic",
            title: "Compara servicios",
            description: "Revisa las opciones de envío aéreo, marítimo, puerta a puerta y casillero.",
          },
          {
            routeKey: "countries",
            actionLabelKey: "actions.exploreTopic",
            title: "Consulta tu destino",
            description: "Cada país tiene requisitos y condiciones propias.",
          },
          {
            routeKey: "faq",
            actionLabelKey: "actions.exploreTopic",
            title: "Resuelve tus dudas",
            description: "Encuentra respuestas a las preguntas más frecuentes sobre el proceso de envío.",
          },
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
    routeKey: "how_it_works",
    template: "process",
    seo: {
      title: "How It Works | BM Envios",
      description: "Learn the BM Envios shipping process, from your quote or mailbox to dispatch and delivery.",
    },
    breadcrumb: [{ labelKey: "navigation.home", routeKey: "home" }, { labelKey: "navigation.howItWorks", current: true }],
    hero: {
      eyebrow: "The process",
      title: "How your shipment works",
      body: "Learn the general steps for shipping with BM Envios, from quote to delivery.",
      image: { ...heroImage, alt: "" },
      primaryAction: { labelKey: "actions.requestQuote", routeKey: "quote" },
      secondaryAction: { labelKey: "actions.seeServices", routeKey: "services" },
    },
    sections: [
      {
        kind: "process",
        heading: "Your shipment in three steps",
        steps: [
          { number: "01", title: "Quote or create your mailbox", description: "Select the service and destination you need." },
          { number: "02", title: "Send your purchases or cargo to Miami", description: "Identify your packages with your mailbox details." },
          { number: "03", title: "We coordinate dispatch and delivery", description: "Check the available mode for your destination." },
        ],
      },
      {
        kind: "cardGrid",
        heading: "Related topics",
        intro: "Review these topics before your next shipment.",
        cards: [
          {
            routeKey: "services",
            actionLabelKey: "actions.exploreTopic",
            title: "Compare services",
            description: "Review air, ocean, door-to-door, and mailbox shipping options.",
          },
          {
            routeKey: "countries",
            actionLabelKey: "actions.exploreTopic",
            title: "Check your destination",
            description: "Each country has its own requirements and conditions.",
          },
          {
            routeKey: "faq",
            actionLabelKey: "actions.exploreTopic",
            title: "Get your questions answered",
            description: "Find answers to the most frequently asked questions about the shipping process.",
          },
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
