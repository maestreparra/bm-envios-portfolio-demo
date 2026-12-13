import type { LocalizedDetailPageDefinition, ServiceDetailRouteKey } from "@/lib/page-registry";

/**
 * Service-detail content: seven typed definitions (ES + EN),
 * rendered through the shared `ServiceDetailTemplate`. Adapted from the
 * approved React/MUI prototype's `locales/{es,en}.json` service-detail
 * copy (`airFreight.*`, `oceanFreight.*`, ... `personalShopper.*`), with
 * every internal "pending conditions" placeholder box replaced by the
 * neutral, non-operational confirmation note required by the content
 * governance rules. Service
 * existence is verified-public; operating conditions (rates, schedules,
 * transit times, restrictions) remain unconfirmed and are never rendered.
 */

const noteEs = { title: "Antes de enviar", body: "Confirma disponibilidad, condiciones y restricciones vigentes con BM Envíos antes de completar tu envío." };
const noteEn = { title: "Before you ship", body: "Confirm current availability, conditions, and restrictions with BM Envios before completing your shipment." };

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
  primaryAction: { labelKey: "actions.requestServiceQuote", routeKey: "quote" as const },
  secondaryAction: { labelKey: "actions.talkToAdvisor", routeKey: "contact" as const },
};
const heroActionsEn = {
  primaryAction: { labelKey: "actions.requestServiceQuote", routeKey: "quote" as const },
  secondaryAction: { labelKey: "actions.talkToAdvisor", routeKey: "contact" as const },
};

function breadcrumb(labelKey: string, routeKey: ServiceDetailRouteKey) {
  return [
    { labelKey: "navigation.home", routeKey: "home" as const },
    { labelKey: "navigation.services", routeKey: "services" as const },
    { labelKey, routeKey, current: true as const },
  ] as const;
}

// ---------------------------------------------------------------------------
// Air freight
// ---------------------------------------------------------------------------
const airHero = { src: "/images/air-freight-hero.webp", width: 1600, height: 1200 };
const airGuidance = { src: "/images/air-freight-process.webp", width: 1600, height: 1067 };

export const airFreightContent: LocalizedDetailPageDefinition = {
  es: {
    routeKey: "air_freight",
    template: "serviceDetail",
    seo: {
      title: "Carga aérea | BM Envíos",
      description: "Envía por vía aérea desde Miami. Conoce el proceso general y solicita confirmación de disponibilidad, condiciones y restricciones.",
    },
    breadcrumb: breadcrumb("breadcrumbs.airFreight", "air_freight"),
    hero: {
      eyebrow: "Carga aérea",
      title: "Carga aérea desde Miami",
      body: "Una alternativa para envíos que requieren coordinación aérea, sujeta a disponibilidad, restricciones y condiciones por destino.",
      image: { ...airHero, alt: "" },
      ...heroActionsEs,
    },
    guidance: {
      heading: "Cuándo considerar la carga aérea",
      lead: "Puede ser útil para paquetes o carga que necesitan una modalidad distinta al transporte marítimo.",
      paragraphs: [
        "Comparte contenido, peso, dimensiones, valor y destino para validar si el artículo puede viajar por vía aérea.",
        "Frecuencia, tiempos, peso mínimo, cálculo volumétrico, recargos, mercancías restringidas y disponibilidad por país deben ser confirmados.",
      ],
      image: { ...airGuidance, alt: "Imagen representativa de carga aérea desde Miami" },
      note: noteEs,
    },
    infoGrid: {
      heading: "Información clave del servicio",
      intro: "Revisa estos puntos antes de enviar y confirma cualquier condición operativa.",
      cards: [
        { title: "Para quién puede funcionar", body: "Compras, paquetes o carga compatible con transporte aéreo." },
        { title: "Qué debes preparar", body: "Contenido, peso, dimensiones, valor y destino final." },
        { title: "Qué confirmará BM Envíos", body: "Disponibilidad, condiciones, documentación y siguiente salida." },
      ],
    },
    process: {
      heading: "Cómo funciona este servicio",
      steps: [
        { number: "01", title: "Cotiza tu carga aérea", description: "Comparte los datos necesarios para recibir orientación." },
        { number: "02", title: "Entrega o recibe la carga en Miami", description: "Sigue las instrucciones de recepción e identificación." },
        { number: "03", title: "Coordinamos despacho y entrega", description: "Confirma condiciones y próximo paso con BM Envíos." },
      ],
    },
    cta: ctaEs,
    contentStatus: "verified-public",
  },
  en: {
    routeKey: "air_freight",
    template: "serviceDetail",
    seo: {
      title: "Air Freight | BM Envios",
      description: "Ship by air from Miami. Learn about the general process and request confirmation of availability, conditions, and restrictions.",
    },
    breadcrumb: breadcrumb("breadcrumbs.airFreight", "air_freight"),
    hero: {
      eyebrow: "Air freight",
      title: "Air freight from Miami",
      body: "An option for shipments that require air coordination, subject to availability, restrictions, and destination-specific conditions.",
      image: { ...airHero, alt: "" },
      ...heroActionsEn,
    },
    guidance: {
      heading: "When to consider air freight",
      lead: "It may be useful for packages or cargo that needs a different mode than ocean transport.",
      paragraphs: [
        "Share contents, weight, dimensions, declared value, and destination to confirm whether the item can travel by air.",
        "Frequency, transit times, minimum weights, volumetric calculations, surcharges, restricted goods, and country availability must be confirmed.",
      ],
      image: { ...airGuidance, alt: "Representative image of air freight from Miami" },
      note: noteEn,
    },
    infoGrid: {
      heading: "Key service information",
      intro: "Review these points before shipping and confirm any operational condition.",
      cards: [
        { title: "Who it may work for", body: "Purchases, packages, or cargo compatible with air transport." },
        { title: "What you need to prepare", body: "Contents, weight, dimensions, declared value, and final destination." },
        { title: "What BM Envios will confirm", body: "Availability, conditions, documentation, and next departure." },
      ],
    },
    process: {
      heading: "How this service works",
      steps: [
        { number: "01", title: "Get a quote for air freight", description: "Share the required details to receive guidance." },
        { number: "02", title: "Drop off or receive cargo in Miami", description: "Follow the reception and labeling instructions." },
        { number: "03", title: "We coordinate dispatch and delivery", description: "Confirm conditions and the next step with BM Envios." },
      ],
    },
    cta: ctaEn,
    contentStatus: "verified-public",
  },
};

// ---------------------------------------------------------------------------
// Ocean freight
// ---------------------------------------------------------------------------
const oceanImage = { src: "/images/ocean-freight-hero.webp", width: 1600, height: 873 };

export const oceanFreightContent: LocalizedDetailPageDefinition = {
  es: {
    routeKey: "ocean_freight",
    template: "serviceDetail",
    seo: {
      title: "Carga marítima | BM Envíos",
      description: "Envía por vía marítima desde Miami. Conoce el proceso general y solicita confirmación de condiciones, salidas y disponibilidad.",
    },
    breadcrumb: breadcrumb("breadcrumbs.oceanFreight", "ocean_freight"),
    hero: {
      eyebrow: "Carga marítima",
      title: "Carga marítima desde Miami",
      body: "Una opción para cargas que requieren transporte por mar, consolidación o mayor capacidad, según el destino.",
      image: { ...oceanImage, alt: "" },
      ...heroActionsEs,
    },
    guidance: {
      heading: "Cuándo considerar la carga marítima",
      lead: "Puede adaptarse a cargas de mayor volumen cuando el tiempo no es el único criterio de decisión.",
      paragraphs: [
        "La cotización debe considerar contenido, volumen, peso, embalaje, valor y destino. BM Envíos orientará sobre recepción y preparación.",
        "Salidas, tiempos, mínimos, cargos portuarios, consolidación, documentación, restricciones y entrega final permanecen sujetos a confirmación.",
      ],
      image: { ...oceanImage, alt: "Imagen representativa de carga marítima desde Miami" },
      note: noteEs,
    },
    infoGrid: {
      heading: "Información clave del servicio",
      intro: "Revisa estos puntos antes de enviar y confirma cualquier condición operativa.",
      cards: [
        { title: "Para qué tipo de carga", body: "Cajas, compras consolidadas o carga comercial compatible." },
        { title: "Cómo se calcula", body: "Volumen, peso, naturaleza de la carga y destino influyen en la cotización." },
        { title: "Qué debes confirmar", body: "Salida, documentación, recepción y modalidad de entrega." },
      ],
    },
    process: {
      heading: "Cómo funciona este servicio",
      steps: [
        { number: "01", title: "Cotiza tu carga marítima", description: "Comparte los datos necesarios para recibir orientación." },
        { number: "02", title: "Prepara y entrega la carga en Miami", description: "Sigue las instrucciones de recepción e identificación." },
        { number: "03", title: "Confirmamos salida y entrega", description: "Confirma condiciones y próximo paso con BM Envíos." },
      ],
    },
    cta: ctaEs,
    contentStatus: "verified-public",
  },
  en: {
    routeKey: "ocean_freight",
    template: "serviceDetail",
    seo: {
      title: "Ocean Freight | BM Envios",
      description: "Ship by sea from Miami. Learn about the general process and request confirmation of departures, conditions, and availability.",
    },
    breadcrumb: breadcrumb("breadcrumbs.oceanFreight", "ocean_freight"),
    hero: {
      eyebrow: "Ocean freight",
      title: "Ocean freight from Miami",
      body: "An option for cargo that requires sea transport, consolidation, or greater capacity, depending on the destination.",
      image: { ...oceanImage, alt: "" },
      ...heroActionsEn,
    },
    guidance: {
      heading: "When to consider ocean freight",
      lead: "It can accommodate higher-volume loads when transit time is not the only decision factor.",
      paragraphs: [
        "Quoting requires contents, volume, weight, packaging, declared value, and destination. BM Envios will guide on reception and preparation.",
        "Departures, transit times, minimums, port charges, consolidation, documentation, restrictions, and final delivery remain subject to confirmation.",
      ],
      image: { ...oceanImage, alt: "Representative image of ocean freight from Miami" },
      note: noteEn,
    },
    infoGrid: {
      heading: "Key service information",
      intro: "Review these points before shipping and confirm any operational condition.",
      cards: [
        { title: "What type of cargo", body: "Boxes, consolidated purchases, or compatible commercial cargo." },
        { title: "How it is calculated", body: "Volume, weight, cargo type, and destination all factor into the quote." },
        { title: "What you need to confirm", body: "Departure, documentation, reception, and delivery mode." },
      ],
    },
    process: {
      heading: "How this service works",
      steps: [
        { number: "01", title: "Get a quote for ocean freight", description: "Share the required details to receive guidance." },
        { number: "02", title: "Prepare and deliver cargo in Miami", description: "Follow the reception and labeling instructions." },
        { number: "03", title: "We confirm departure and delivery", description: "Confirm conditions and the next step with BM Envios." },
      ],
    },
    cta: ctaEn,
    contentStatus: "verified-public",
  },
};

// ---------------------------------------------------------------------------
// Door to door
// ---------------------------------------------------------------------------
const doorImage = { src: "/images/door-to-door-hero.webp", width: 1600, height: 1999 };

export const doorToDoorContent: LocalizedDetailPageDefinition = {
  es: {
    routeKey: "door_to_door",
    template: "serviceDetail",
    seo: {
      title: "Puerta a puerta | BM Envíos",
      description: "Coordina una entrega puerta a puerta desde Miami hasta tu destino. Consulta cobertura, condiciones y próximos pasos.",
    },
    breadcrumb: breadcrumb("breadcrumbs.doorToDoor", "door_to_door"),
    hero: {
      eyebrow: "Puerta a puerta",
      title: "Coordina una entrega puerta a puerta",
      body: "Solicita orientación para gestionar el envío desde Miami hasta una dirección elegible en el país de destino.",
      image: { ...doorImage, alt: "" },
      ...heroActionsEs,
    },
    guidance: {
      heading: "Una experiencia con menos puntos de coordinación",
      lead: "La modalidad puerta a puerta busca simplificar la recepción final cuando existe cobertura para la ubicación indicada.",
      paragraphs: [
        "Comparte dirección completa, referencias, datos de contacto y características del envío para validar la disponibilidad.",
        "Antes de enviar, confirma las zonas atendidas, exclusiones, intentos de entrega, posibles recargos y condiciones aplicables.",
      ],
      image: { ...doorImage, alt: "Imagen representativa del servicio puerta a puerta" },
      note: noteEs,
    },
    infoGrid: {
      heading: "Información clave del servicio",
      intro: "Revisa estos puntos antes de enviar y confirma cualquier condición operativa.",
      cards: [
        { title: "Confirma la cobertura", body: "La disponibilidad depende del país, ciudad y zona de entrega." },
        { title: "Prepara la dirección", body: "Incluye referencias, contacto y restricciones de acceso." },
        { title: "Coordina la recepción", body: "BM Envíos confirmará el procedimiento y próximo paso." },
      ],
    },
    process: {
      heading: "Cómo funciona este servicio",
      steps: [
        { number: "01", title: "Cotiza con dirección de destino", description: "Comparte los datos necesarios para recibir orientación." },
        { number: "02", title: "Envía tus compras o carga a Miami", description: "Sigue las instrucciones de recepción e identificación." },
        { number: "03", title: "Coordinamos la entrega elegible", description: "Confirma condiciones y próximo paso con BM Envíos." },
      ],
    },
    cta: ctaEs,
    contentStatus: "verified-public",
  },
  en: {
    routeKey: "door_to_door",
    template: "serviceDetail",
    seo: {
      title: "Door-to-Door Delivery | BM Envios",
      description: "Coordinate a door-to-door delivery from Miami to your destination. Check coverage, conditions, and next steps.",
    },
    breadcrumb: breadcrumb("breadcrumbs.doorToDoor", "door_to_door"),
    hero: {
      eyebrow: "Door to door",
      title: "Coordinate a door-to-door delivery",
      body: "Request guidance to manage the shipment from Miami to an eligible address in the destination country.",
      image: { ...doorImage, alt: "" },
      ...heroActionsEn,
    },
    guidance: {
      heading: "Fewer coordination points for the recipient",
      lead: "Door-to-door delivery aims to simplify final reception when coverage exists for the indicated location.",
      paragraphs: [
        "Share the full address, references, contact details, and shipment characteristics to validate availability.",
        "Before shipping, confirm covered areas, exclusions, delivery attempts, possible surcharges, and applicable conditions.",
      ],
      image: { ...doorImage, alt: "Representative image of door-to-door delivery service" },
      note: noteEn,
    },
    infoGrid: {
      heading: "Key service information",
      intro: "Review these points before shipping and confirm any operational condition.",
      cards: [
        { title: "Confirm coverage", body: "Availability depends on the country, city, and delivery zone." },
        { title: "Prepare the address", body: "Include references, contact information, and access restrictions." },
        { title: "Coordinate reception", body: "BM Envios will confirm the procedure and next step." },
      ],
    },
    process: {
      heading: "How this service works",
      steps: [
        { number: "01", title: "Quote with destination address", description: "Share the required details to receive guidance." },
        { number: "02", title: "Send your purchases or cargo to Miami", description: "Follow the reception and labeling instructions." },
        { number: "03", title: "We coordinate the eligible delivery", description: "Confirm conditions and the next step with BM Envios." },
      ],
    },
    cta: ctaEn,
    contentStatus: "verified-public",
  },
};

// ---------------------------------------------------------------------------
// Mailbox (Miami)
// ---------------------------------------------------------------------------
const mailboxImage = { src: "/images/mailbox-hero.webp", width: 1600, height: 1067 };

export const mailboxContent: LocalizedDetailPageDefinition = {
  es: {
    routeKey: "mailbox",
    template: "serviceDetail",
    seo: {
      title: "Casillero en Miami | BM Envíos",
      description: "Recibe tus compras online en un casillero en Miami y coordina su envío a Venezuela, Colombia o Costa Rica.",
    },
    breadcrumb: breadcrumb("breadcrumbs.mailbox", "mailbox"),
    hero: {
      eyebrow: "Casillero en Miami",
      title: "Recibe tus compras en un casillero en Miami",
      body: "Solicita un identificador para recibir compras online y preparar su envío hacia Venezuela, Colombia o Costa Rica.",
      image: { ...mailboxImage, alt: "" },
      primaryAction: { labelKey: "actions.createMailbox", routeKey: "registration" },
      secondaryAction: { labelKey: "actions.talkToAdvisor", routeKey: "contact" },
    },
    guidance: {
      heading: "Compra online con una dirección en Miami",
      lead: "El casillero facilita la recepción e identificación de compras antes de coordinar su envío internacional.",
      paragraphs: [
        "Después del registro, BM Envíos debe confirmar la dirección, identificador, formato correcto de entrega y canales de notificación.",
        "Almacenamiento, consolidación, repaque, fotografías, cargos adicionales, artículos prohibidos y permanencia máxima requieren términos aprobados.",
      ],
      image: { ...mailboxImage, alt: "Imagen representativa del servicio de casillero en Miami" },
      note: noteEs,
    },
    infoGrid: {
      heading: "Información clave del servicio",
      intro: "Revisa estos puntos antes de enviar y confirma cualquier condición operativa.",
      cards: [
        { title: "Registra tus datos", body: "Solicita el casillero mediante el formulario y consentimiento de privacidad." },
        { title: "Identifica tus compras", body: "Usa la dirección y el identificador exactamente como indique BM Envíos." },
        { title: "Coordina el envío", body: "Confirma consolidación, modalidad, destino y condiciones finales." },
      ],
    },
    process: {
      heading: "Cómo funciona este servicio",
      steps: [
        { number: "01", title: "Solicita tu casillero", description: "Comparte los datos necesarios para recibir orientación." },
        { number: "02", title: "Compra e identifica tus paquetes", description: "Sigue las instrucciones de recepción e identificación." },
        { number: "03", title: "Coordina el envío a tu destino", description: "Confirma condiciones y próximo paso con BM Envíos." },
      ],
    },
    cta: ctaEs,
    contentStatus: "verified-public",
  },
  en: {
    routeKey: "mailbox",
    template: "serviceDetail",
    seo: {
      title: "Miami Mailbox | BM Envios",
      description: "Receive your online purchases at a Miami mailbox and coordinate shipping to Venezuela, Colombia, or Costa Rica.",
    },
    breadcrumb: breadcrumb("breadcrumbs.mailbox", "mailbox"),
    hero: {
      eyebrow: "Miami mailbox",
      title: "Receive your purchases at a Miami mailbox",
      body: "Request an identifier to receive online purchases and prepare shipping to Venezuela, Colombia, or Costa Rica.",
      image: { ...mailboxImage, alt: "" },
      primaryAction: { labelKey: "actions.createMailbox", routeKey: "registration" },
      secondaryAction: { labelKey: "actions.talkToAdvisor", routeKey: "contact" },
    },
    guidance: {
      heading: "Shop online with a Miami address",
      lead: "The mailbox simplifies reception and identification of purchases before coordinating international shipping.",
      paragraphs: [
        "After registration, BM Envios must confirm the address, identifier, correct delivery format, and notification channels.",
        "Storage, consolidation, repacking, photos, additional charges, prohibited items, and maximum retention require approved terms.",
      ],
      image: { ...mailboxImage, alt: "Representative image of the Miami mailbox service" },
      note: noteEn,
    },
    infoGrid: {
      heading: "Key service information",
      intro: "Review these points before shipping and confirm any operational condition.",
      cards: [
        { title: "Register your details", body: "Request the mailbox through the form and privacy consent." },
        { title: "Identify your purchases", body: "Use the address and identifier exactly as specified by BM Envios." },
        { title: "Coordinate the shipment", body: "Confirm consolidation, service mode, destination, and final conditions." },
      ],
    },
    process: {
      heading: "How this service works",
      steps: [
        { number: "01", title: "Request your mailbox", description: "Share the required details to receive guidance." },
        { number: "02", title: "Shop and label your packages", description: "Follow the reception and labeling instructions." },
        { number: "03", title: "Coordinate shipping to your destination", description: "Confirm conditions and the next step with BM Envios." },
      ],
    },
    cta: ctaEn,
    contentStatus: "verified-public",
  },
};

// ---------------------------------------------------------------------------
// Consolidation and storage
// ---------------------------------------------------------------------------
const consolidationHero = { src: "/images/consolidation-storage-hero.webp", width: 1600, height: 1067 };
const consolidationGuidance = { src: "/images/air-freight-process.webp", width: 1600, height: 1067 };

export const consolidationStorageContent: LocalizedDetailPageDefinition = {
  es: {
    routeKey: "consolidation_storage",
    template: "serviceDetail",
    seo: {
      title: "Consolidación y almacén | BM Envíos",
      description: "Agrupa varias compras o piezas de carga en Miami y prepara un solo despacho hacia tu destino con BM Envíos.",
    },
    breadcrumb: breadcrumb("breadcrumbs.consolidationStorage", "consolidation_storage"),
    hero: {
      eyebrow: "Consolidación y almacén",
      title: "Agrupa y prepara tus envíos en Miami",
      body: "Recibe varias compras o piezas de carga, agrúpalas y prepara un solo despacho según tu destino.",
      image: { ...consolidationHero, alt: "" },
      ...heroActionsEs,
    },
    guidance: {
      heading: "Organiza varias compras o piezas de carga",
      lead: "La consolidación puede ayudarte a coordinar varios paquetes antes de preparar el despacho internacional.",
      paragraphs: [
        "BM Envíos puede recibir compras identificadas, organizarlas y preparar la carga según las instrucciones acordadas.",
        "Días de almacenamiento, repaque, fotografías, manejo, mercancías restringidas y cargos adicionales deben confirmarse antes de autorizar el despacho.",
      ],
      image: { ...consolidationGuidance, alt: "Imagen representativa del servicio de consolidación en Miami" },
      note: noteEs,
    },
    infoGrid: {
      heading: "Información clave del servicio",
      intro: "Revisa estos puntos antes de enviar y confirma cualquier condición operativa.",
      cards: [
        { title: "Qué puede consolidarse", body: "Compras o piezas compatibles que puedan prepararse juntas para el mismo destino." },
        { title: "Cómo identificar cada paquete", body: "Usa los datos de casillero o las instrucciones asignadas para reconocer cada recepción." },
        { title: "Qué cargos debes confirmar", body: "Almacenamiento, manejo, repaque, consolidación y preparación del despacho." },
      ],
    },
    process: {
      heading: "Cómo funciona este servicio",
      steps: [
        { number: "01", title: "Solicita recepción o consolidación", description: "Comparte qué paquetes o piezas deseas agrupar." },
        { number: "02", title: "Envía e identifica cada paquete", description: "Sigue las instrucciones asignadas para cada recepción." },
        { number: "03", title: "Confirma preparación y despacho", description: "Aprueba condiciones, cargos y destino antes de enviar." },
      ],
    },
    cta: ctaEs,
    contentStatus: "verified-public",
  },
  en: {
    routeKey: "consolidation_storage",
    template: "serviceDetail",
    seo: {
      title: "Consolidation and Storage | BM Envios",
      description: "Group multiple purchases or cargo pieces in Miami and prepare a single shipment to your destination with BM Envios.",
    },
    breadcrumb: breadcrumb("breadcrumbs.consolidationStorage", "consolidation_storage"),
    hero: {
      eyebrow: "Consolidation and storage",
      title: "Group and prepare your shipments in Miami",
      body: "Receive multiple purchases or cargo pieces, group them, and prepare a single shipment to your destination.",
      image: { ...consolidationHero, alt: "" },
      ...heroActionsEn,
    },
    guidance: {
      heading: "Organize multiple purchases or cargo pieces",
      lead: "Consolidation can help you coordinate multiple packages before preparing the international shipment.",
      paragraphs: [
        "BM Envios can receive identified purchases, organize them, and prepare the cargo according to agreed instructions.",
        "Storage days, repackaging, photos, handling, restricted goods, and additional charges must be confirmed before authorizing the shipment.",
      ],
      image: { ...consolidationGuidance, alt: "Representative image of consolidation service in Miami" },
      note: noteEn,
    },
    infoGrid: {
      heading: "Key service information",
      intro: "Review these points before shipping and confirm any operational conditions.",
      cards: [
        { title: "What can be consolidated", body: "Compatible purchases or pieces that can be prepared together for the same destination." },
        { title: "How to label each package", body: "Use the mailbox details or assigned instructions to identify each incoming shipment." },
        { title: "Charges to confirm", body: "Storage, handling, repackaging, consolidation, and shipment preparation." },
      ],
    },
    process: {
      heading: "How this service works",
      steps: [
        { number: "01", title: "Request reception or consolidation", description: "Share which packages or pieces you want to group." },
        { number: "02", title: "Ship and label each package", description: "Follow the assigned instructions for each incoming reception." },
        { number: "03", title: "Confirm preparation and dispatch", description: "Approve conditions, charges, and destination before shipping." },
      ],
    },
    cta: ctaEn,
    contentStatus: "verified-public",
  },
};

// ---------------------------------------------------------------------------
// Domestic (US) ground freight
// ---------------------------------------------------------------------------
const groundHero = { src: "/images/domestic-ground-freight-hero.webp", width: 1600, height: 1102 };
const groundGuidance = { src: "/images/domestic-ground-freight-process.webp", width: 1600, height: 1067 };

export const domesticGroundFreightContent: LocalizedDetailPageDefinition = {
  es: {
    routeKey: "domestic_ground_freight",
    template: "serviceDetail",
    seo: {
      title: "Carga terrestre en Estados Unidos | BM Envíos",
      description: "Coordina el traslado terrestre de mercancía dentro de Estados Unidos como parte de tu operación de envío internacional con BM Envíos.",
    },
    breadcrumb: breadcrumb("breadcrumbs.domesticGroundFreight", "domestic_ground_freight"),
    hero: {
      eyebrow: "Carga terrestre en EE. UU.",
      title: "Coordina carga terrestre hacia Miami",
      body: "Gestiona el traslado nacional de compras o carga como parte de tu operación internacional.",
      image: { ...groundHero, alt: "" },
      ...heroActionsEs,
    },
    guidance: {
      heading: "Traslado nacional como parte de tu operación",
      lead: "Puede apoyar la movilización de mercancía dentro de Estados Unidos antes de su recepción o despacho desde Miami.",
      paragraphs: [
        "Comparte origen, destino, tipo de carga, dimensiones y condiciones de recogido para evaluar la coordinación terrestre.",
        "Cobertura, transportista, ventana de recogido, tiempos, maniobras, seguro y restricciones dependen de cada solicitud.",
      ],
      image: { ...groundGuidance, alt: "Imagen representativa del servicio de transporte terrestre en EE. UU." },
      note: noteEs,
    },
    infoGrid: {
      heading: "Información clave del servicio",
      intro: "Revisa estos puntos antes de enviar y confirma cualquier condición operativa.",
      cards: [
        { title: "Qué información compartir", body: "Dirección de origen, destino, tipo de carga, peso, dimensiones y contacto de recogido." },
        { title: "Qué puede afectar el servicio", body: "Distancia, acceso, horario, equipo requerido, carga especial y disponibilidad." },
        { title: "Qué confirmará BM Envíos", body: "Cobertura, transportista, ventana estimada, condiciones y siguiente paso." },
      ],
    },
    process: {
      heading: "Cómo funciona este servicio",
      steps: [
        { number: "01", title: "Solicita coordinación terrestre", description: "Comparte origen, destino y características de la carga." },
        { number: "02", title: "Confirmamos recogido y traslado", description: "Valida disponibilidad, condiciones y contacto responsable." },
        { number: "03", title: "Recibimos o entregamos en Miami", description: "Integramos el traslado con el siguiente paso de tu envío." },
      ],
    },
    cta: ctaEs,
    contentStatus: "verified-public",
  },
  en: {
    routeKey: "domestic_ground_freight",
    template: "serviceDetail",
    seo: {
      title: "US Domestic Ground Freight | BM Envios",
      description: "Coordinate the domestic transport of goods within the United States as part of your international shipping operation with BM Envios.",
    },
    breadcrumb: breadcrumb("breadcrumbs.domesticGroundFreight", "domestic_ground_freight"),
    hero: {
      eyebrow: "US ground freight",
      title: "Coordinate ground freight to Miami",
      body: "Manage the domestic transport of purchases or cargo as part of your international operation.",
      image: { ...groundHero, alt: "" },
      ...heroActionsEn,
    },
    guidance: {
      heading: "Domestic transport as part of your operation",
      lead: "Can support the movement of goods within the United States before reception or dispatch from Miami.",
      paragraphs: [
        "Share the origin, destination, cargo type, dimensions, and pickup conditions to evaluate ground coordination.",
        "Coverage, carrier, pickup window, transit times, handling, insurance, and restrictions depend on each request.",
      ],
      image: { ...groundGuidance, alt: "Representative image of US ground freight service" },
      note: noteEn,
    },
    infoGrid: {
      heading: "Key service information",
      intro: "Review these points before shipping and confirm any operational conditions.",
      cards: [
        { title: "What information to share", body: "Origin address, destination, cargo type, weight, dimensions, and pickup contact." },
        { title: "What can affect the service", body: "Distance, access, schedule, required equipment, special cargo, and availability." },
        { title: "What BM Envios will confirm", body: "Coverage, carrier, estimated window, conditions, and next step." },
      ],
    },
    process: {
      heading: "How this service works",
      steps: [
        { number: "01", title: "Request ground coordination", description: "Share the origin, destination, and cargo details." },
        { number: "02", title: "We confirm pickup and transport", description: "Validate availability, conditions, and responsible contact." },
        { number: "03", title: "We receive or deliver in Miami", description: "We integrate the transport with the next step of your shipment." },
      ],
    },
    cta: ctaEn,
    contentStatus: "verified-public",
  },
};

// ---------------------------------------------------------------------------
// Personal shopper
// ---------------------------------------------------------------------------
const shopperHero = { src: "/images/mailbox-hero.webp", width: 1600, height: 1067 };
const shopperGuidance = { src: "/images/door-to-door-hero.webp", width: 1600, height: 1999 };

export const personalShopperContent: LocalizedDetailPageDefinition = {
  es: {
    routeKey: "personal_shopper",
    template: "serviceDetail",
    seo: {
      title: "Personal shopper | BM Envíos",
      description: "Solicita orientación para gestionar compras en línea y coordinar su recepción y envío desde Miami hacia tu destino con BM Envíos.",
    },
    breadcrumb: breadcrumb("breadcrumbs.personalShopper", "personal_shopper"),
    hero: {
      eyebrow: "Personal shopper",
      title: "Recibe apoyo para comprar y enviar",
      body: "Solicita orientación para gestionar compras en línea y coordinar su recepción y envío desde Miami.",
      image: { ...shopperHero, alt: "" },
      ...heroActionsEs,
    },
    guidance: {
      heading: "Acompañamiento cuando necesitas ayuda para comprar",
      lead: "Este servicio puede orientarte cuando no puedes completar una compra directamente o necesitas apoyo durante el proceso.",
      paragraphs: [
        "Comparte la tienda, los artículos, cantidades, enlaces, variantes y destino para revisar la solicitud antes de realizar cualquier gestión.",
        "Disponibilidad, forma de pago, comisiones, cambios, devoluciones, impuestos y restricciones de cada tienda deben confirmarse previamente.",
      ],
      image: { ...shopperGuidance, alt: "Imagen representativa del servicio de personal shopper en Miami" },
      note: noteEs,
    },
    infoGrid: {
      heading: "Información clave del servicio",
      intro: "Revisa estos puntos antes de enviar y confirma cualquier condición operativa.",
      cards: [
        { title: "Qué debes enviar", body: "Enlaces, cantidades, talla o variante, presupuesto y país de destino." },
        { title: "Qué debes confirmar", body: "Precio final, disponibilidad, impuestos, comisión y condiciones de la tienda." },
        { title: "Qué ocurre después", body: "La compra aprobada se recibe en Miami y continúa por el servicio de envío acordado." },
      ],
    },
    process: {
      heading: "Cómo funciona este servicio",
      steps: [
        { number: "01", title: "Comparte lo que deseas comprar", description: "Envía enlaces, variantes, cantidades y presupuesto." },
        { number: "02", title: "Revisa y aprueba la gestión", description: "Confirma disponibilidad, total y condiciones antes de pagar." },
        { number: "03", title: "Recibimos y coordinamos tu envío", description: "La compra llega a Miami y continúa hacia tu destino." },
      ],
    },
    cta: ctaEs,
    contentStatus: "verified-public",
  },
  en: {
    routeKey: "personal_shopper",
    template: "serviceDetail",
    seo: {
      title: "Personal Shopper | BM Envios",
      description: "Request guidance to manage online purchases and coordinate their reception and shipment from Miami to your destination with BM Envios.",
    },
    breadcrumb: breadcrumb("breadcrumbs.personalShopper", "personal_shopper"),
    hero: {
      eyebrow: "Personal shopper",
      title: "Get support to shop and ship",
      body: "Request guidance to manage online purchases and coordinate their reception and shipping from Miami.",
      image: { ...shopperHero, alt: "" },
      ...heroActionsEn,
    },
    guidance: {
      heading: "Guidance when you need help buying",
      lead: "This service can guide you when you cannot complete a purchase directly or need support during the process.",
      paragraphs: [
        "Share the store, items, quantities, links, variants, and destination to review the request before any action is taken.",
        "Availability, payment method, commissions, exchanges, returns, taxes, and each store's restrictions must be confirmed beforehand.",
      ],
      image: { ...shopperGuidance, alt: "Representative image of personal shopper service in Miami" },
      note: noteEn,
    },
    infoGrid: {
      heading: "Key service information",
      intro: "Review these points before shipping and confirm any operational conditions.",
      cards: [
        { title: "What to send us", body: "Links, quantities, size or variant, budget, and destination country." },
        { title: "What to confirm", body: "Final price, availability, taxes, commission, and store conditions." },
        { title: "What happens next", body: "The approved purchase is received in Miami and continues via the agreed shipping service." },
      ],
    },
    process: {
      heading: "How this service works",
      steps: [
        { number: "01", title: "Share what you want to buy", description: "Send links, variants, quantities, and budget." },
        { number: "02", title: "Review and approve the request", description: "Confirm availability, total, and conditions before payment." },
        { number: "03", title: "We receive and coordinate your shipment", description: "The purchase arrives in Miami and continues to your destination." },
      ],
    },
    cta: ctaEn,
    contentStatus: "verified-public",
  },
};
