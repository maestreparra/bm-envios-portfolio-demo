import type { LocalizedLegalPageDefinition } from "@/lib/page-registry";

/**
 * Legal (portfolio-demo notice) content: privacy and terms.
 * Neither page is a real client policy or terms of service -- both state
 * only the portfolio-demo boundary. No legal
 * boilerplate, jurisdiction, governing law, retention period, controller
 * identity, user-rights process, cookies policy, dispute terms, or
 * limitation-of-liability language appears anywhere in this file.
 */

export const privacyContent: LocalizedLegalPageDefinition = {
  es: {
    routeKey: "privacy",
    template: "legal",
    seo: {
      title: "Aviso de privacidad de portafolio | BM Envíos",
      description: "Aviso de demostración de portafolio: explica cómo se comportan los formularios de este sitio y qué información no solicitan.",
    },
    breadcrumb: [
      { labelKey: "navigation.home", routeKey: "home" },
      { labelKey: "breadcrumbs.privacy", routeKey: "privacy", current: true },
    ],
    portfolioLabel: "Demostración de portafolio",
    title: "Aviso de privacidad de portafolio",
    intro:
      "Este sitio es una demostración de portafolio de diseño e ingeniería. Este aviso explica cómo se comportan los formularios que ves aquí; no es una política de privacidad aprobada por un cliente.",
    sections: [
      {
        heading: "Los formularios son demostraciones locales",
        paragraphs: [
          "Los formularios de cotización, contacto y registro de casillero de este sitio son demostraciones interactivas locales.",
          "Los valores que escribas se mantienen únicamente en el estado temporal del componente mientras interactúas con el formulario.",
        ],
      },
      {
        heading: "Nada se transmite ni se almacena",
        paragraphs: [
          "El adaptador que procesa el envío del formulario no transmite ni almacena la información que escribas. No hay analítica ni endpoint de formulario conectado.",
        ],
      },
      {
        heading: "Qué no solicita esta demostración",
        paragraphs: [
          "Esta demostración no solicita documento de identidad, contraseña, datos de pago ni carga de archivos.",
        ],
      },
      {
        heading: "Política de privacidad de producción",
        paragraphs: [
          "Una política de privacidad de producción requiere aprobación legal y del cliente, y está fuera del alcance de esta edición de portafolio.",
        ],
      },
    ],
    crossLinkRouteKey: "terms",
    crossLinkLabel: "Ver el aviso de términos de portafolio",
  },
  en: {
    routeKey: "privacy",
    template: "legal",
    seo: {
      title: "Portfolio privacy notice | BM Envios",
      description: "Portfolio demonstration notice: explains how this site's forms behave and what information they do not request.",
    },
    breadcrumb: [
      { labelKey: "navigation.home", routeKey: "home" },
      { labelKey: "breadcrumbs.privacy", routeKey: "privacy", current: true },
    ],
    portfolioLabel: "Portfolio demonstration",
    title: "Portfolio privacy notice",
    intro:
      "This site is a design and engineering portfolio demonstration. This notice explains how the forms you see here behave; it is not a client-approved privacy policy.",
    sections: [
      {
        heading: "The forms are local demonstrations",
        paragraphs: [
          "This site's quote, contact, and mailbox registration forms are local, interactive demonstrations.",
          "The values you enter are held only in transient component state while you interact with the form.",
        ],
      },
      {
        heading: "Nothing is transmitted or persisted",
        paragraphs: [
          "The adapter that processes form submission does not transmit or persist the information you enter. No analytics or form endpoint is connected.",
        ],
      },
      {
        heading: "What this demonstration does not request",
        paragraphs: ["This demonstration never requests an identity document, password, payment data, or a file upload."],
      },
      {
        heading: "Production privacy policy",
        paragraphs: [
          "A production privacy policy requires client and legal approval, and is outside the scope of this portfolio edition.",
        ],
      },
    ],
    crossLinkRouteKey: "terms",
    crossLinkLabel: "View the portfolio terms notice",
  },
};

export const termsContent: LocalizedLegalPageDefinition = {
  es: {
    routeKey: "terms",
    template: "legal",
    seo: {
      title: "Aviso de términos de portafolio | BM Envíos",
      description: "Aviso de demostración de portafolio: explica qué no crean los formularios de este sitio.",
    },
    breadcrumb: [
      { labelKey: "navigation.home", routeKey: "home" },
      { labelKey: "breadcrumbs.terms", routeKey: "terms", current: true },
    ],
    portfolioLabel: "Demostración de portafolio",
    title: "Aviso de términos de portafolio",
    intro:
      "Este sitio es una demostración de portafolio de diseño e ingeniería. Este aviso explica el alcance de los formularios de demostración; no son los términos de servicio de un cliente.",
    sections: [
      {
        heading: "Los formularios no crean solicitudes reales",
        paragraphs: [
          "Los formularios de demostración de este sitio no crean solicitudes de servicio, cotizaciones, cuentas ni compromisos de envío reales.",
        ],
      },
      {
        heading: "No se establecen condiciones operativas",
        paragraphs: [
          "Ninguna tarifa, cobertura, horario o restricción queda establecida por el uso de estas demostraciones.",
        ],
      },
      {
        heading: "Términos de servicio de producción",
        paragraphs: [
          "Los términos de servicio de producción requieren aprobación legal y del cliente, y están fuera del alcance de esta edición de portafolio.",
        ],
      },
    ],
    crossLinkRouteKey: "privacy",
    crossLinkLabel: "Ver el aviso de privacidad de portafolio",
  },
  en: {
    routeKey: "terms",
    template: "legal",
    seo: {
      title: "Portfolio terms notice | BM Envios",
      description: "Portfolio demonstration notice: explains what this site's forms do not create.",
    },
    breadcrumb: [
      { labelKey: "navigation.home", routeKey: "home" },
      { labelKey: "breadcrumbs.terms", routeKey: "terms", current: true },
    ],
    portfolioLabel: "Portfolio demonstration",
    title: "Portfolio terms notice",
    intro:
      "This site is a design and engineering portfolio demonstration. This notice explains the scope of the demonstration forms; it is not a client's terms of service.",
    sections: [
      {
        heading: "The forms create no real requests",
        paragraphs: [
          "This site's demonstration forms create no real service requests, quotes, accounts, or shipment commitments.",
        ],
      },
      {
        heading: "No operating conditions are established",
        paragraphs: ["No rate, coverage, schedule, or restriction is established by using these demonstrations."],
      },
      {
        heading: "Production service terms",
        paragraphs: [
          "Production service terms require client and legal approval, and are outside the scope of this portfolio edition.",
        ],
      },
    ],
    crossLinkRouteKey: "privacy",
    crossLinkLabel: "View the portfolio privacy notice",
  },
};
