import type { LocalizedCorePageDefinition } from "@/lib/page-registry";

/**
 * Services (Hub template). Exposes all seven service categories --
 * including domestic_ground_freight, which an older prototype list
 * omitted. Card hrefs resolve through route keys to their canonical
 * service-detail paths, which are implemented.
 */
const heroImage = { src: "/images/services-hero.webp", width: 1600, height: 1102 };
const airImage = { src: "/images/service-air-freight.webp", width: 800, height: 600, alt: "" };
const oceanImage = { src: "/images/service-ocean-freight.webp", width: 800, height: 437, alt: "" };
const doorImage = { src: "/images/service-door-to-door.webp", width: 640, height: 800, alt: "" };

export const servicesContent: LocalizedCorePageDefinition = {
  es: {
    routeKey: "services",
    template: "hub",
    seo: {
      title: "Servicios | BM Envíos",
      description:
        "Conoce todos los servicios de BM Envíos: carga aérea, marítima, puerta a puerta, casillero, consolidación, carga terrestre y personal shopper.",
    },
    hero: {
      eyebrow: "Nuestros servicios",
      title: "Elige cómo quieres enviar",
      body: "Compara nuestras opciones de envío y casillero para encontrar la que mejor se adapta a tu destino.",
      image: { ...heroImage, alt: "" },
      primaryAction: { labelKey: "actions.requestQuote", routeKey: "quote" },
      secondaryAction: { labelKey: "actions.howItWorks", routeKey: "how_it_works" },
    },
    sections: [
      {
        kind: "text",
        heading: "Cómo elegir tu servicio",
        lead: "Cada servicio tiene condiciones propias según tu destino.",
        paragraphs: [
          "Ofrecemos varias formas de enviar desde Estados Unidos hacia Venezuela, Colombia y Costa Rica: carga aérea, marítima, puerta a puerta, casillero en Miami, consolidación y almacén, carga terrestre y personal shopper.",
          "La disponibilidad y condiciones de cada servicio varían según el país de destino; revisa cada servicio o cotiza para conocer las opciones vigentes en tu caso.",
        ],
        image: { ...heroImage, alt: "Opciones de envío de BM Envíos" },
        variant: "panel",
      },
      {
        kind: "cardGrid",
        heading: "Nuestro portafolio de servicios",
        intro: "Explora cada servicio para conocer su cobertura y condiciones.",
        cards: [
          {
            routeKey: "air_freight",
            actionLabelKey: "actions.seeService",
            title: "Carga aérea",
            description: "Envía tus compras o carga por vía aérea.",
            note: "Cobertura disponible según destino.",
            image: airImage,
          },
          {
            routeKey: "ocean_freight",
            actionLabelKey: "actions.seeService",
            title: "Carga marítima",
            description: "Una alternativa para cargas que requieren transporte marítimo.",
            note: "Condiciones disponibles según destino.",
            image: oceanImage,
          },
          {
            routeKey: "door_to_door",
            actionLabelKey: "actions.seeService",
            title: "Puerta a puerta",
            description: "Coordina el envío y la entrega según tu destino.",
            note: "Disponibilidad según área de entrega.",
            image: doorImage,
          },
          {
            routeKey: "mailbox",
            actionLabelKey: "actions.seeService",
            title: "Casillero en Miami",
            description: "Recibe tus compras en línea con una dirección de casillero a tu nombre.",
            note: "Consulta condiciones antes de registrarte.",
          },
          {
            routeKey: "consolidation_storage",
            actionLabelKey: "actions.seeService",
            title: "Consolidación y almacén",
            description: "Agrupa tus compras en un mismo envío y consulta las condiciones de almacenamiento.",
            note: "Condiciones vigentes antes de enviar.",
          },
          {
            routeKey: "domestic_ground_freight",
            actionLabelKey: "actions.seeService",
            title: "Carga terrestre en Estados Unidos",
            description: "Transporte terrestre dentro de Estados Unidos hacia nuestro centro en Miami.",
            note: "Disponibilidad según origen.",
          },
          {
            routeKey: "personal_shopper",
            actionLabelKey: "actions.seeService",
            title: "Personal shopper",
            description: "Te ayudamos a realizar tus compras en tiendas de Estados Unidos.",
            note: "Servicio sujeto a condiciones vigentes.",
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
    routeKey: "services",
    template: "hub",
    seo: {
      title: "Services | BM Envios",
      description:
        "Explore every BM Envios service: air freight, ocean freight, door-to-door, mailbox, consolidation, ground freight, and personal shopper.",
    },
    hero: {
      eyebrow: "Our services",
      title: "Choose how you want to ship",
      body: "Compare our shipping and mailbox options to find the one that best fits your destination.",
      image: { ...heroImage, alt: "" },
      primaryAction: { labelKey: "actions.requestQuote", routeKey: "quote" },
      secondaryAction: { labelKey: "actions.howItWorks", routeKey: "how_it_works" },
    },
    sections: [
      {
        kind: "text",
        heading: "How to choose your service",
        lead: "Each service has its own conditions depending on your destination.",
        paragraphs: [
          "We offer several ways to ship from the United States to Venezuela, Colombia, and Costa Rica: air freight, ocean freight, door-to-door, a Miami mailbox, consolidation and storage, ground freight, and personal shopper.",
          "Availability and conditions for each service vary by destination country; review each service or request a quote to see the current options for your case.",
        ],
        image: { ...heroImage, alt: "BM Envios shipping options" },
        variant: "panel",
      },
      {
        kind: "cardGrid",
        heading: "Our service portfolio",
        intro: "Explore each service to see its coverage and conditions.",
        cards: [
          {
            routeKey: "air_freight",
            actionLabelKey: "actions.seeService",
            title: "Air freight",
            description: "Ship your purchases or cargo by air.",
            note: "Coverage available by destination.",
            image: airImage,
          },
          {
            routeKey: "ocean_freight",
            actionLabelKey: "actions.seeService",
            title: "Ocean freight",
            description: "An alternative for cargo that requires sea transport.",
            note: "Conditions available by destination.",
            image: oceanImage,
          },
          {
            routeKey: "door_to_door",
            actionLabelKey: "actions.seeService",
            title: "Door to door",
            description: "Coordinate shipping and delivery for your destination.",
            note: "Availability by delivery area.",
            image: doorImage,
          },
          {
            routeKey: "mailbox",
            actionLabelKey: "actions.seeService",
            title: "Miami mailbox",
            description: "Receive your online purchases with a mailbox address in your name.",
            note: "Review conditions before registering.",
          },
          {
            routeKey: "consolidation_storage",
            actionLabelKey: "actions.seeService",
            title: "Consolidation and storage",
            description: "Group your purchases into a single shipment and review storage conditions.",
            note: "Check current conditions before shipping.",
          },
          {
            routeKey: "domestic_ground_freight",
            actionLabelKey: "actions.seeService",
            title: "US domestic ground freight",
            description: "Ground transport within the United States to our Miami hub.",
            note: "Availability by origin.",
          },
          {
            routeKey: "personal_shopper",
            actionLabelKey: "actions.seeService",
            title: "Personal shopper",
            description: "We help you complete purchases at United States stores.",
            note: "Service subject to current conditions.",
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
