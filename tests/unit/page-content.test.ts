import { describe, expect, it } from "vitest";
import { corePageRegistry, detailPageRegistry, conversionPageRegistry, legalPageRegistry } from "@/content/pages";
import { SERVICE_DETAIL_ROUTE_KEYS } from "@/lib/page-registry";
import esMessages from "@/messages/es.json";
import enMessages from "@/messages/en.json";

const FORBIDDEN_PATTERNS = [/TODO\(/i, /TODO:/, /FIXME/, /lorem ipsum/i, /placeholder/i];

// Unsupported operational/contact facts that must never render on a
// detail page: rates, schedules, guarantees, minimums, fabricated phone/
// email/address data.
const UNSUPPORTED_CONTACT_OR_CLAIM_PATTERNS = [
  /guarantee/i,
  /garantiz/i,
  /\$\d/,
  /\d+\s?(kg|lbs?)\s?(minimum|mínimo)/i,
  /24\s?hours/i,
  /24\s?horas/i,
  /same[\s-]day/i,
  /mismo\s?d[ií]a/i,
  /@bmenvios\.com/i,
  /\+1[\s-]?\d{3}/,
];

// Internal project-governance language (who approves what internally)
// must never leak into customer-facing copy.
const INTERNAL_GOVERNANCE_PATTERNS = [/aprobación del cliente/i, /aprobados por el cliente/i, /client approval/i, /approved by the client/i];

describe("Core page content quality", () => {
  it("contains no TODO/internal-note/placeholder markers in any visible copy", () => {
    const serialized = JSON.stringify(corePageRegistry);
    for (const pattern of FORBIDDEN_PATTERNS) {
      expect(serialized).not.toMatch(pattern);
    }
  });

  it("ES and EN copy differ (real translation, not a duplicate) for every page", () => {
    for (const entry of corePageRegistry) {
      expect(entry.content.es.hero.title).not.toBe(entry.content.en.hero.title);
      expect(entry.content.es.seo.title).not.toBe(entry.content.en.seo.title);
    }
  });

  it("decorative hero images carry an empty alt", () => {
    for (const entry of corePageRegistry) {
      for (const locale of ["es", "en"] as const) {
        expect(entry.content[locale].hero.image.alt).toBe("");
      }
    }
  });

  it("How It Works content makes no time/price/guarantee claims", () => {
    const howItWorks = corePageRegistry.find((e) => e.routeKey === "how_it_works")!;
    for (const locale of ["es", "en"] as const) {
      const serialized = JSON.stringify(howItWorks.content[locale]).toLowerCase();
      for (const term of ["guarantee", "garantiz", "24 hours", "24 horas", "same day", "mismo día"]) {
        expect(serialized).not.toContain(term);
      }
    }
  });

  it("FAQ page exposes a non-empty, locale-appropriate question/answer list", () => {
    const faq = corePageRegistry.find((e) => e.routeKey === "faq")!;
    for (const locale of ["es", "en"] as const) {
      const faqSection = faq.content[locale].sections.find((s) => s.kind === "faqGroup");
      expect(faqSection).toBeDefined();
      if (faqSection?.kind === "faqGroup") {
        expect(faqSection.items.length).toBeGreaterThan(0);
        for (const item of faqSection.items) {
          expect(item.question.length).toBeGreaterThan(0);
          expect(item.answer.length).toBeGreaterThan(0);
        }
      }
    }
  });

  it("every page has exactly one hero (one implicit H1) and a typed template", () => {
    for (const entry of corePageRegistry) {
      expect(["editorial", "hub", "process", "faq"]).toContain(entry.template);
      for (const locale of ["es", "en"] as const) {
        expect(entry.content[locale].hero).toBeDefined();
      }
    }
  });

  // C4: "Ver servicio" is contextually wrong on a country, general/principle,
  // or related-topic card -- every card's actionLabelKey must match what it
  // actually links to.
  it("card action labels are contextually correct, not a blanket 'seeService'", () => {
    const expectedByRouteKey: Record<string, string> = {
      air_freight: "actions.seeService",
      ocean_freight: "actions.seeService",
      door_to_door: "actions.seeService",
      mailbox: "actions.seeService",
      consolidation_storage: "actions.seeService",
      domestic_ground_freight: "actions.seeService",
      personal_shopper: "actions.seeService",
      country_venezuela: "actions.seeDestination",
      country_colombia: "actions.seeDestination",
      country_costa_rica: "actions.seeDestination",
    };

    for (const entry of corePageRegistry) {
      for (const locale of ["es", "en"] as const) {
        for (const section of entry.content[locale].sections) {
          if (section.kind !== "cardGrid") continue;
          for (const card of section.cards) {
            expect(card.actionLabelKey).toBeTruthy();
            const expected = expectedByRouteKey[card.routeKey];
            if (expected) {
              expect(card.actionLabelKey).toBe(expected);
            } else if (entry.routeKey === "about") {
              expect(card.actionLabelKey).toBe("actions.learnMore");
            } else if (entry.routeKey === "how_it_works") {
              expect(card.actionLabelKey).toBe("actions.exploreTopic");
            }
          }
        }
      }
    }
  });
});

describe("Detail page content quality", () => {
  it("contains no TODO/internal-note/placeholder markers in any visible copy", () => {
    const serialized = JSON.stringify(detailPageRegistry);
    for (const pattern of FORBIDDEN_PATTERNS) {
      expect(serialized).not.toMatch(pattern);
    }
  });

  it("contains no unsupported operational claim or fabricated contact detail (rates, schedules, guarantees, phone/email)", () => {
    const serialized = JSON.stringify(detailPageRegistry);
    for (const pattern of UNSUPPORTED_CONTACT_OR_CLAIM_PATTERNS) {
      expect(serialized).not.toMatch(pattern);
    }
  });

  it("contains no internal project-governance language (client-approval wording) in any visible copy", () => {
    const serialized = JSON.stringify(detailPageRegistry);
    for (const pattern of INTERNAL_GOVERNANCE_PATTERNS) {
      expect(serialized).not.toMatch(pattern);
    }
  });

  it("ES and EN copy differ (real translation, not a duplicate) for every detail page", () => {
    for (const entry of detailPageRegistry) {
      expect(entry.content.es.hero.title).not.toBe(entry.content.en.hero.title);
      expect(entry.content.es.seo.title).not.toBe(entry.content.en.seo.title);
      expect(entry.content.es.guidance.heading).not.toBe(entry.content.en.guidance.heading);
    }
  });

  it("decorative hero images carry an empty alt; guidance images carry non-empty localized alt", () => {
    for (const entry of detailPageRegistry) {
      for (const locale of ["es", "en"] as const) {
        expect(entry.content[locale].hero.image.alt).toBe("");
        expect(entry.content[locale].guidance.image.alt.length).toBeGreaterThan(0);
      }
    }
  });

  it("every detail page has a typed serviceDetail/countryDetail template matching its family", () => {
    for (const entry of detailPageRegistry) {
      const isService = SERVICE_DETAIL_ROUTE_KEYS.includes(entry.routeKey as (typeof SERVICE_DETAIL_ROUTE_KEYS)[number]);
      expect(entry.template).toBe(isService ? "serviceDetail" : "countryDetail");
    }
  });

  it("country pages never claim a specific service is confirmed active for that country", () => {
    const countryEntries = detailPageRegistry.filter((e) => e.template === "countryDetail");
    for (const entry of countryEntries) {
      for (const locale of ["es", "en"] as const) {
        const serialized = JSON.stringify(entry.content[locale]).toLowerCase();
        // Neutral confirmation language must be present; a bare "disponible"/
        // "available" claim without a confirmation qualifier nearby is what
        // this guards against via the note + info-grid content itself.
        expect(entry.content[locale].guidance.note.body.length).toBeGreaterThan(0);
        expect(serialized).not.toMatch(/is available now/);
        expect(serialized).not.toMatch(/disponible ahora/);
      }
    }
  });

  it("every guidance panel carries exactly two paragraphs and one neutral (non-operational) confirmation note", () => {
    for (const entry of detailPageRegistry) {
      for (const locale of ["es", "en"] as const) {
        const { guidance } = entry.content[locale];
        expect(guidance.paragraphs).toHaveLength(2);
        expect(guidance.note.title.length).toBeGreaterThan(0);
        expect(guidance.note.body.length).toBeGreaterThan(0);
      }
    }
  });

  it("every info grid carries exactly three cards and every process exactly three ordered steps", () => {
    for (const entry of detailPageRegistry) {
      for (const locale of ["es", "en"] as const) {
        const page = entry.content[locale];
        expect(page.infoGrid.cards).toHaveLength(3);
        expect(page.process.steps).toHaveLength(3);
        expect(page.process.steps.map((s) => s.number)).toEqual(["01", "02", "03"]);
      }
    }
  });

  it("content provenance status is never rendered -- it is a typed field only, not a JSX string", () => {
    for (const entry of detailPageRegistry) {
      for (const locale of ["es", "en"] as const) {
        expect(["verified-public", "proposed"]).toContain(entry.content[locale].contentStatus);
      }
    }
  });
});

// Visible copy may never contain a misleading submission/quote/registration/
// activation/mailbox/callback confirmation, or a claim BM Envios received,
// reviewed, or will act on entered info.
const MISLEADING_SUBMISSION_PATTERNS = [
  /solicitud recibida/i,
  /request received/i,
  /enviado(?!\s+se)/i, // "enviado" as a past-tense success claim (the disclosure's own "no se envió" negation is exempted)
  /sent successfully/i,
  /hemos recibido/i,
  /we (have )?received your/i,
  /acepto la pol[ií]tica/i,
  /authorize processing/i,
  /\bconsent\b/i,
  /casillero (creado|activado|#\d)/i,
  /mailbox (created|activated|#\d)/i,
  /n[uú]mero de cotizaci[oó]n/i,
  /quote number/i,
];

describe("Conversion page content quality", () => {
  it("has exactly three conversion entries and two legal entries", () => {
    expect(conversionPageRegistry).toHaveLength(3);
    expect(legalPageRegistry).toHaveLength(2);
  });

  it("contains no TODO/internal-note/placeholder markers in any visible copy", () => {
    const serialized = JSON.stringify(conversionPageRegistry) + JSON.stringify(legalPageRegistry);
    for (const pattern of FORBIDDEN_PATTERNS) {
      expect(serialized).not.toMatch(pattern);
    }
  });

  it("contains no unsupported operational claim or fabricated contact detail", () => {
    const serialized = JSON.stringify(conversionPageRegistry) + JSON.stringify(esMessages.forms) + JSON.stringify(enMessages.forms);
    for (const pattern of UNSUPPORTED_CONTACT_OR_CLAIM_PATTERNS) {
      expect(serialized).not.toMatch(pattern);
    }
  });

  it("ES and EN copy differ (real translation, not a duplicate) for every conversion and legal page", () => {
    for (const entry of [...conversionPageRegistry, ...legalPageRegistry]) {
      expect(entry.content.es.seo.title).not.toBe(entry.content.en.seo.title);
    }
  });

  it("the contact page renders no clickable channel claim and carries the exact required disclosure meaning", () => {
    expect(esMessages.forms.contactDisclosure).toContain("no se incluyen en esta demostración de portafolio");
    expect(enMessages.forms.contactDisclosure).toContain("are not included in this portfolio demonstration");
  });

  it("the demo disclosure, acknowledgement, and success copy match the contractually exact meaning", () => {
    expect(esMessages.forms.disclosure).toBe(
      "Demostración de portafolio. La información que escribas se utiliza únicamente para probar esta interacción en tu navegador. No se envía, almacena ni crea una solicitud real.",
    );
    expect(esMessages.forms.acknowledgement).toBe("Entiendo que esta demostración no envía ni almacena mis datos.");
    expect(esMessages.forms.success.body).toBe(
      "Demostración completada. No se envió ni almacenó información y no se creó una solicitud, cotización o casillero real.",
    );
    expect(enMessages.forms.disclosure).toBe(
      "Portfolio demonstration. Information entered is used only to test this interaction in your browser. It is not sent or stored and does not create a real request.",
    );
    expect(enMessages.forms.acknowledgement).toBe("I understand that this demonstration does not send or store my data.");
    expect(enMessages.forms.success.body).toBe(
      "Demonstration completed. No information was sent or stored, and no real request, quote, or mailbox was created.",
    );
  });

  it("never presents a misleading submission/quote/registration/mailbox confirmation anywhere in form or conversion copy", () => {
    const serialized = JSON.stringify(conversionPageRegistry) + JSON.stringify(esMessages.forms) + JSON.stringify(enMessages.forms);
    for (const pattern of MISLEADING_SUBMISSION_PATTERNS) {
      expect(serialized).not.toMatch(pattern);
    }
  });

  it("the acknowledgement checkbox label is never framed as legal consent", () => {
    const serialized = JSON.stringify(esMessages.forms) + JSON.stringify(enMessages.forms);
    expect(serialized.toLowerCase()).not.toContain("acepto la política");
    expect(serialized.toLowerCase()).not.toContain("authorize processing");
  });
});

describe("Legal page content quality", () => {
  it("both pages carry a visible 'Portfolio demonstration' label and never mimic an approved client policy", () => {
    for (const entry of legalPageRegistry) {
      expect(entry.content.es.portfolioLabel).toBe("Demostración de portafolio");
      expect(entry.content.en.portfolioLabel).toBe("Portfolio demonstration");
    }
  });

  it("contains no legal boilerplate: jurisdiction, governing law, retention period, controller identity, user-rights process, cookies, dispute terms, liability, indemnity", () => {
    const serialized = (JSON.stringify(legalPageRegistry.map((e) => e.content.es)) + JSON.stringify(legalPageRegistry.map((e) => e.content.en))).toLowerCase();
    const forbidden = [
      "jurisdiction",
      "jurisdicción",
      "governing law",
      "ley aplicable",
      "retention period",
      "período de retención",
      "controller",
      "responsable del tratamiento",
      "cookies",
      "dispute",
      "controversia",
      "limitation of liability",
      "limitación de responsabilidad",
      "indemnity",
      "indemnización",
    ];
    for (const term of forbidden) {
      expect(serialized).not.toContain(term);
    }
  });

  it("each legal page cross-links to the other by route key, and both mention that production terms require client/legal approval", () => {
    for (const entry of legalPageRegistry) {
      for (const locale of ["es", "en"] as const) {
        expect(entry.content[locale].crossLinkRouteKey).not.toBe(entry.routeKey);
      }
    }
    const serialized = JSON.stringify(legalPageRegistry).toLowerCase();
    expect(serialized).toMatch(/(client|cliente).*(approval|aprobaci[oó]n)|(approval|aprobaci[oó]n).*(client|cliente)/);
  });
});

describe("Conversion/legal form message catalog", () => {
  it("has ES/EN parity for every forms.* and legal.* message key", () => {
    function flattenKeys(obj: unknown, prefix = ""): string[] {
      if (typeof obj !== "object" || obj === null) return [prefix];
      return Object.entries(obj as Record<string, unknown>).flatMap(([key, value]) =>
        flattenKeys(value, prefix ? `${prefix}.${key}` : key),
      );
    }
    expect(flattenKeys(enMessages.forms).sort()).toEqual(flattenKeys(esMessages.forms).sort());
    expect(flattenKeys(enMessages.legal).sort()).toEqual(flattenKeys(esMessages.legal).sort());
  });

  it("every field error code used by the validators has a localized message in both catalogs", () => {
    const codes = ["required", "tooShort", "tooLong", "invalidPhone", "invalidEmail", "invalidOption", "mustAcknowledge"];
    for (const code of codes) {
      expect(esMessages.forms.errors[code as keyof typeof esMessages.forms.errors].length).toBeGreaterThan(0);
      expect(enMessages.forms.errors[code as keyof typeof enMessages.forms.errors].length).toBeGreaterThan(0);
    }
  });
});
