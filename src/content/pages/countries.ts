import type { LocalizedCorePageDefinition } from "@/lib/page-registry";

/**
 * Countries (Hub template). Exposes the three approved destinations --
 * Venezuela, Colombia, Costa Rica. Card hrefs resolve through route keys
 * to their canonical country-detail paths, which are implemented.
 */
const heroImage = { src: "/images/countries-hero.webp", width: 1600, height: 873 };
const venezuelaImage = { src: "/images/country-venezuela.webp", width: 800, height: 458, alt: "" };
const colombiaImage = { src: "/images/country-colombia.webp", width: 800, height: 458, alt: "" };
const costaRicaImage = { src: "/images/country-costa-rica.webp", width: 800, height: 458, alt: "" };

export const countriesContent: LocalizedCorePageDefinition = {
  es: {
    routeKey: "countries",
    template: "hub",
    seo: {
      title: "Países | BM Envíos",
      description: "Conoce los destinos de BM Envíos: Venezuela, Colombia y Costa Rica, con servicios y requisitos propios de cada país.",
    },
    hero: {
      eyebrow: "Nuestros destinos",
      title: "¿A dónde quieres enviar?",
      body: "Explora los servicios y requisitos disponibles para Venezuela, Colombia y Costa Rica.",
      image: { ...heroImage, alt: "" },
      primaryAction: { labelKey: "actions.requestQuote", routeKey: "quote" },
      secondaryAction: { labelKey: "actions.seeServices", routeKey: "services" },
    },
    sections: [
      {
        kind: "text",
        heading: "Servicios según tu destino",
        lead: "Cada país tiene condiciones y requisitos propios.",
        paragraphs: [
          "Las opciones de envío y entrega disponibles dependen del país de destino. Selecciona tu destino para conocer los servicios y requisitos vigentes.",
          "Consulta la sección de servicios para comparar las modalidades de envío disponibles antes de cotizar.",
        ],
        image: { ...heroImage, alt: "Destinos de envío de BM Envíos" },
        variant: "panel",
      },
      {
        kind: "cardGrid",
        heading: "Nuestros destinos",
        intro: "Selecciona un país para conocer sus servicios y requisitos.",
        cards: [
          {
            routeKey: "country_venezuela",
            actionLabelKey: "actions.seeDestination",
            title: "Venezuela",
            description: "Explora servicios y requisitos para enviar a Venezuela.",
            note: "Servicios y requisitos según destino.",
            image: venezuelaImage,
          },
          {
            routeKey: "country_colombia",
            actionLabelKey: "actions.seeDestination",
            title: "Colombia",
            description: "Explora servicios y requisitos para enviar a Colombia.",
            note: "Servicios y requisitos según destino.",
            image: colombiaImage,
          },
          {
            routeKey: "country_costa_rica",
            actionLabelKey: "actions.seeDestination",
            title: "Costa Rica",
            description: "Explora servicios y requisitos para enviar a Costa Rica.",
            note: "Servicios y requisitos según destino.",
            image: costaRicaImage,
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
    routeKey: "countries",
    template: "hub",
    seo: {
      title: "Countries | BM Envios",
      description: "Explore BM Envios destinations: Venezuela, Colombia, and Costa Rica, each with its own services and requirements.",
    },
    hero: {
      eyebrow: "Our destinations",
      title: "Where do you want to ship?",
      body: "Explore the services and requirements available for Venezuela, Colombia, and Costa Rica.",
      image: { ...heroImage, alt: "" },
      primaryAction: { labelKey: "actions.requestQuote", routeKey: "quote" },
      secondaryAction: { labelKey: "actions.seeServices", routeKey: "services" },
    },
    sections: [
      {
        kind: "text",
        heading: "Services by destination",
        lead: "Each country has its own conditions and requirements.",
        paragraphs: [
          "Available shipping and delivery options depend on the destination country. Select your destination to see the current services and requirements.",
          "Check the services section to compare available shipping modes before requesting a quote.",
        ],
        image: { ...heroImage, alt: "BM Envios shipping destinations" },
        variant: "panel",
      },
      {
        kind: "cardGrid",
        heading: "Our destinations",
        intro: "Select a country to see its services and requirements.",
        cards: [
          {
            routeKey: "country_venezuela",
            actionLabelKey: "actions.seeDestination",
            title: "Venezuela",
            description: "Explore services and requirements for shipping to Venezuela.",
            note: "Services and requirements by destination.",
            image: venezuelaImage,
          },
          {
            routeKey: "country_colombia",
            actionLabelKey: "actions.seeDestination",
            title: "Colombia",
            description: "Explore services and requirements for shipping to Colombia.",
            note: "Services and requirements by destination.",
            image: colombiaImage,
          },
          {
            routeKey: "country_costa_rica",
            actionLabelKey: "actions.seeDestination",
            title: "Costa Rica",
            description: "Explore services and requirements for shipping to Costa Rica.",
            note: "Services and requirements by destination.",
            image: costaRicaImage,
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
