import type { CountryDetailRouteKey, LocalizedDetailPageDefinition } from "@/lib/page-registry";

/**
 * Country-detail content: three typed definitions (ES + EN),
 * rendered through the shared `CountryDetailTemplate`. Adapted from the
 * approved React/MUI prototype's `locales/{es,en}.json` country-detail copy
 * (`venezuela.*`, `colombia.*`, `costaRica.*`), with every internal
 * "pending conditions" placeholder box replaced by the neutral,
 * non-operational confirmation note required by the content governance
 * rules. These pages
 * never claim a specific service is active in the country -- copy stays
 * neutral and directs the user to request confirmation.
 */

const noteEs = { title: "Información operativa pendiente", body: "Confirma disponibilidad, condiciones y restricciones vigentes con BM Envíos antes de completar tu envío." };
const noteEn = { title: "Operational information pending", body: "Confirm current availability, conditions, and restrictions with BM Envios before completing your shipment." };

const ctaEs = {
  heading: "Cuéntanos qué necesitas enviar",
  body: "Cotiza tu envío o crea tu casillero según tu próximo paso.",
  primaryAction: { labelKey: "actions.quoteMyShipment", routeKey: "quote" as const },
  secondaryAction: { labelKey: "actions.createMailbox", routeKey: "registration" as const },
};
const ctaEn = {
  heading: "Tell us what you need to ship",
  body: "Quote your shipment or create your mailbox for your next step.",
  primaryAction: { labelKey: "actions.quoteMyShipment", routeKey: "quote" as const },
  secondaryAction: { labelKey: "actions.createMailbox", routeKey: "registration" as const },
};

const heroActionsEs = {
  primaryAction: { labelKey: "actions.requestQuote", routeKey: "quote" as const },
  secondaryAction: { labelKey: "actions.seeServices", routeKey: "services" as const },
};
const heroActionsEn = {
  primaryAction: { labelKey: "actions.requestQuote", routeKey: "quote" as const },
  secondaryAction: { labelKey: "actions.seeServices", routeKey: "services" as const },
};

function breadcrumb(labelKey: string, routeKey: CountryDetailRouteKey) {
  return [
    { labelKey: "navigation.home", routeKey: "home" as const },
    { labelKey: "navigation.countries", routeKey: "countries" as const },
    { labelKey, routeKey, current: true as const },
  ] as const;
}

// ---------------------------------------------------------------------------
// Venezuela
// ---------------------------------------------------------------------------
const venezuelaImage = { src: "/images/domestic-ground-freight-process.webp", width: 1600, height: 1067 };

export const venezuelaContent: LocalizedDetailPageDefinition = {
  es: {
    routeKey: "country_venezuela",
    template: "countryDetail",
    seo: {
      title: "Envíos a Venezuela | BM Envíos",
      description: "Envía compras personales y carga comercial desde Miami a Venezuela. Revisa modalidades, requisitos y próximos pasos.",
    },
    breadcrumb: breadcrumb("breadcrumbs.countryVenezuela", "country_venezuela"),
    hero: {
      eyebrow: "Envíos a Venezuela",
      title: "Envíos desde Miami a Venezuela",
      body: "Revisa modalidades, requisitos y próximos pasos para enviar compras personales o carga hacia Venezuela.",
      image: { ...venezuelaImage, alt: "" },
      ...heroActionsEs,
    },
    guidance: {
      heading: "Planifica tu envío a Venezuela",
      lead: "Define primero qué necesitas enviar y en qué ciudad o zona deseas recibirlo.",
      paragraphs: [
        "La página reúne alternativas de transporte, casillero en Miami y orientación para preparar la carga antes de solicitar una cotización.",
        "Las ciudades atendidas, salidas, tiempos, documentos, artículos restringidos y modalidad puerta a puerta deben ser confirmados por BM Envíos.",
      ],
      image: { ...venezuelaImage, alt: "Imagen representativa de operaciones de carga hacia Venezuela" },
      note: noteEs,
    },
    infoGrid: {
      heading: "Información clave antes de enviar",
      intro: "Revisa estos puntos y solicita confirmación cuando una condición dependa del servicio o ubicación.",
      cards: [
        { title: "Servicios disponibles", body: "Carga aérea, marítima, casillero y puerta a puerta sujetos a confirmación por ruta." },
        { title: "Qué debes preparar", body: "Descripción del contenido, peso, dimensiones, valor y ciudad de destino." },
        { title: "Entrega y cobertura", body: "Consulta si existe entrega puerta a puerta o retiro según tu localidad." },
      ],
    },
    process: {
      heading: "Proceso general hacia Venezuela",
      steps: [
        { number: "01", title: "Cotiza para Venezuela", description: "Comparte el contenido, medidas y ubicación de destino." },
        { number: "02", title: "Envía tus compras o carga a Miami", description: "Identifica los paquetes con los datos indicados." },
        { number: "03", title: "Coordinamos el despacho y la entrega", description: "Confirma la modalidad disponible para Venezuela." },
      ],
    },
    cta: ctaEs,
    contentStatus: "proposed",
  },
  en: {
    routeKey: "country_venezuela",
    template: "countryDetail",
    seo: {
      title: "Shipping to Venezuela | BM Envios",
      description: "Ship personal purchases and commercial cargo from Miami to Venezuela. Review modes, requirements, and next steps.",
    },
    breadcrumb: breadcrumb("breadcrumbs.countryVenezuela", "country_venezuela"),
    hero: {
      eyebrow: "Shipping to Venezuela",
      title: "Shipments from Miami to Venezuela",
      body: "Review shipping modes, requirements, and next steps for personal purchases or cargo to Venezuela.",
      image: { ...venezuelaImage, alt: "" },
      ...heroActionsEn,
    },
    guidance: {
      heading: "Plan your shipment to Venezuela",
      lead: "Start by defining what you need to ship and which city or area you want it delivered to.",
      paragraphs: [
        "This page gathers transport options, Miami mailbox services, and guidance for preparing cargo before requesting a quote.",
        "Cities served, departure schedules, transit times, required documents, restricted items, and door-to-door availability must be confirmed by BM Envios.",
      ],
      image: { ...venezuelaImage, alt: "Representative image of cargo operations to Venezuela" },
      note: noteEn,
    },
    infoGrid: {
      heading: "Key information before shipping",
      intro: "Review these points and request confirmation when a condition depends on the service or location.",
      cards: [
        { title: "Available services", body: "Air freight, ocean freight, mailbox, and door to door subject to confirmation per route." },
        { title: "What to prepare", body: "Contents description, weight, dimensions, declared value, and destination city." },
        { title: "Delivery and coverage", body: "Check whether door-to-door delivery or pickup is available for your location." },
      ],
    },
    process: {
      heading: "General process toward Venezuela",
      steps: [
        { number: "01", title: "Quote for Venezuela", description: "Share the contents, measurements, and destination location." },
        { number: "02", title: "Send your purchases or cargo to Miami", description: "Label packages with the indicated details." },
        { number: "03", title: "We coordinate dispatch and delivery", description: "Confirm the available mode for Venezuela." },
      ],
    },
    cta: ctaEn,
    contentStatus: "proposed",
  },
};

// ---------------------------------------------------------------------------
// Colombia
// ---------------------------------------------------------------------------
const colombiaImage = { src: "/images/domestic-ground-freight-hero.webp", width: 1600, height: 1102 };

export const colombiaContent: LocalizedDetailPageDefinition = {
  es: {
    routeKey: "country_colombia",
    template: "countryDetail",
    seo: {
      title: "Envíos a Colombia | BM Envíos",
      description: "Envía compras personales y carga comercial desde Miami a Colombia. Revisa modalidades, requisitos y próximos pasos.",
    },
    breadcrumb: breadcrumb("breadcrumbs.countryColombia", "country_colombia"),
    hero: {
      eyebrow: "Envíos a Colombia",
      title: "Envíos desde Miami a Colombia",
      body: "Conoce el proceso general y solicita confirmación de servicios, requisitos y cobertura para tu destino en Colombia.",
      image: { ...colombiaImage, alt: "" },
      ...heroActionsEs,
    },
    guidance: {
      heading: "Prepara tu envío a Colombia",
      lead: "Selecciona la modalidad según el tipo de artículo, volumen y ciudad de destino.",
      paragraphs: [
        "BM Envíos puede orientar la recepción en Miami y las alternativas de transporte publicadas para este mercado.",
        "La disponibilidad real por ciudad, condiciones aduanales, tiempos estimados y opciones de entrega necesitan validación operativa.",
      ],
      image: { ...colombiaImage, alt: "Imagen representativa de envíos a Colombia" },
      note: noteEs,
    },
    infoGrid: {
      heading: "Información clave antes de enviar",
      intro: "Revisa estos puntos y solicita confirmación cuando una condición dependa del servicio o ubicación.",
      cards: [
        { title: "Servicios por confirmar", body: "Consulta qué modalidades están activas para Colombia antes de enviar a Miami." },
        { title: "Información para cotizar", body: "Comparte contenido, medidas, peso, valor y ciudad o municipio de destino." },
        { title: "Entrega coordinada", body: "BM Envíos confirmará la modalidad disponible y el siguiente paso." },
      ],
    },
    process: {
      heading: "Proceso general hacia Colombia",
      steps: [
        { number: "01", title: "Cotiza para Colombia", description: "Comparte el contenido, medidas y ubicación de destino." },
        { number: "02", title: "Envía tus compras o carga a Miami", description: "Identifica los paquetes con los datos indicados." },
        { number: "03", title: "Coordinamos el despacho y la entrega", description: "Confirma la modalidad disponible para Colombia." },
      ],
    },
    cta: ctaEs,
    contentStatus: "proposed",
  },
  en: {
    routeKey: "country_colombia",
    template: "countryDetail",
    seo: {
      title: "Shipping to Colombia | BM Envios",
      description: "Ship personal purchases and commercial cargo from Miami to Colombia. Review service options, requirements, and next steps.",
    },
    breadcrumb: breadcrumb("breadcrumbs.countryColombia", "country_colombia"),
    hero: {
      eyebrow: "Shipping to Colombia",
      title: "Shipping from Miami to Colombia",
      body: "Learn about the general process and request confirmation of services, requirements, and coverage for your destination in Colombia.",
      image: { ...colombiaImage, alt: "" },
      ...heroActionsEn,
    },
    guidance: {
      heading: "Prepare your shipment to Colombia",
      lead: "Select the service based on item type, volume, and destination city.",
      paragraphs: [
        "BM Envios can guide Miami reception and published transport options for this market.",
        "Actual coverage by city, customs conditions, estimated transit times, and delivery options require operational validation.",
      ],
      image: { ...colombiaImage, alt: "Representative image of shipments to Colombia" },
      note: noteEn,
    },
    infoGrid: {
      heading: "Key information before shipping",
      intro: "Review these points and request confirmation when a condition depends on the service or location.",
      cards: [
        { title: "Services to confirm", body: "Check which service modes are active for Colombia before shipping to Miami." },
        { title: "Information needed to quote", body: "Share contents, dimensions, weight, declared value, and destination city or municipality." },
        { title: "Coordinated delivery", body: "BM Envios will confirm the available service mode and next step." },
      ],
    },
    process: {
      heading: "General process to Colombia",
      steps: [
        { number: "01", title: "Get a quote for Colombia", description: "Share contents, dimensions, and destination location." },
        { number: "02", title: "Send your purchases or cargo to Miami", description: "Label the packages with the provided details." },
        { number: "03", title: "We coordinate dispatch and delivery", description: "Confirm the available service mode for Colombia." },
      ],
    },
    cta: ctaEn,
    contentStatus: "proposed",
  },
};

// ---------------------------------------------------------------------------
// Costa Rica
// ---------------------------------------------------------------------------
const costaRicaImage = { src: "/images/costa-rica-hero.webp", width: 1600, height: 1600 };

export const costaRicaContent: LocalizedDetailPageDefinition = {
  es: {
    routeKey: "country_costa_rica",
    template: "countryDetail",
    seo: {
      title: "Envíos a Costa Rica | BM Envíos",
      description: "Envía compras personales y carga comercial desde Miami a Costa Rica. Consulta opciones y recibe orientación.",
    },
    breadcrumb: breadcrumb("breadcrumbs.countryCostaRica", "country_costa_rica"),
    hero: {
      eyebrow: "Envíos a Costa Rica",
      title: "Envíos desde Miami a Costa Rica",
      body: "Consulta opciones de envío y recibe orientación según el tipo de carga y el punto de entrega en Costa Rica.",
      image: { ...costaRicaImage, alt: "" },
      ...heroActionsEs,
    },
    guidance: {
      heading: "Organiza tu envío a Costa Rica",
      lead: "Confirma el servicio disponible antes de completar tu compra o trasladar carga a Miami.",
      paragraphs: [
        "Esta página separa la información general del destino para evitar aplicar condiciones de otros países por error.",
        "Antes de enviar, confirma las rutas, documentación, cobertura, frecuencia, restricciones y modalidad de entrega disponibles para tu caso.",
      ],
      image: { ...costaRicaImage, alt: "Imagen representativa de envíos a Costa Rica" },
      note: noteEs,
    },
    infoGrid: {
      heading: "Información clave antes de enviar",
      intro: "Revisa estos puntos y solicita confirmación cuando una condición dependa del servicio o ubicación.",
      cards: [
        { title: "Modalidad disponible", body: "Verifica si tu envío puede viajar por la alternativa recomendada para Costa Rica." },
        { title: "Datos necesarios", body: "Indica contenido, valor, peso, dimensiones y ubicación de entrega." },
        { title: "Asistencia directa", body: "Solicita orientación por WhatsApp, SMS o llamada antes de enviar." },
      ],
    },
    process: {
      heading: "Proceso general hacia Costa Rica",
      steps: [
        { number: "01", title: "Cotiza para Costa Rica", description: "Comparte el contenido, medidas y ubicación de destino." },
        { number: "02", title: "Envía tus compras o carga a Miami", description: "Identifica los paquetes con los datos indicados." },
        { number: "03", title: "Coordinamos el despacho y la entrega", description: "Confirma la modalidad disponible para Costa Rica." },
      ],
    },
    cta: ctaEs,
    contentStatus: "proposed",
  },
  en: {
    routeKey: "country_costa_rica",
    template: "countryDetail",
    seo: {
      title: "Shipping to Costa Rica | BM Envios",
      description: "Ship personal purchases and commercial cargo from Miami to Costa Rica. Explore options and get expert guidance.",
    },
    breadcrumb: breadcrumb("breadcrumbs.countryCostaRica", "country_costa_rica"),
    hero: {
      eyebrow: "Shipping to Costa Rica",
      title: "Shipping from Miami to Costa Rica",
      body: "Explore shipping options and receive guidance based on cargo type and delivery point in Costa Rica.",
      image: { ...costaRicaImage, alt: "" },
      ...heroActionsEn,
    },
    guidance: {
      heading: "Organize your shipment to Costa Rica",
      lead: "Confirm available service before completing your purchase or moving cargo to Miami.",
      paragraphs: [
        "This page keeps destination-specific information separate to avoid applying another country's conditions in error.",
        "Before shipping, confirm the routes, documentation, coverage, frequency, restrictions, and delivery option available for your shipment.",
      ],
      image: { ...costaRicaImage, alt: "Representative image of shipments to Costa Rica" },
      note: noteEn,
    },
    infoGrid: {
      heading: "Key information before shipping",
      intro: "Review these points and request confirmation when a condition depends on the service or location.",
      cards: [
        { title: "Available service mode", body: "Verify whether your shipment can travel via the recommended option for Costa Rica." },
        { title: "Required data", body: "Provide contents, declared value, weight, dimensions, and delivery location." },
        { title: "Direct assistance", body: "Request guidance via WhatsApp, SMS, or phone call before shipping." },
      ],
    },
    process: {
      heading: "General process to Costa Rica",
      steps: [
        { number: "01", title: "Get a quote for Costa Rica", description: "Share contents, dimensions, and destination location." },
        { number: "02", title: "Send your purchases or cargo to Miami", description: "Label the packages with the provided details." },
        { number: "03", title: "We coordinate dispatch and delivery", description: "Confirm the available service mode for Costa Rica." },
      ],
    },
    cta: ctaEn,
    contentStatus: "proposed",
  },
};
