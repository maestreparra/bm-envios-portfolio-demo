import type {
  AnyPageRegistryEntry,
  ConversionPageRegistryEntry,
  DetailPageRegistryEntry,
  LegalPageRegistryEntry,
  PageRegistryEntry,
} from "@/lib/page-registry";
import { aboutContent } from "./about";
import { servicesContent } from "./services";
import { countriesContent } from "./countries";
import { howItWorksContent } from "./how-it-works";
import { faqContent } from "./faq";
import {
  airFreightContent,
  oceanFreightContent,
  doorToDoorContent,
  mailboxContent,
} from "./service-details";
import { venezuelaContent } from "./country-details";
import { quoteContent, contactContent, registrationContent } from "./conversion";
import { privacyContent, termsContent } from "./legal";

/**
 * The exactly-five-entry core page registry. Each entry pairs a stable
 * route key + template with its complete ES/EN `CorePageDefinition`.
 */
export const corePageRegistry: readonly PageRegistryEntry[] = [
  { routeKey: "about", template: "editorial", content: aboutContent },
  { routeKey: "services", template: "hub", content: servicesContent },
  { routeKey: "countries", template: "hub", content: countriesContent },
  { routeKey: "how_it_works", template: "process", content: howItWorksContent },
  { routeKey: "faq", template: "faq", content: faqContent },
];

/**
 * The exactly-ten-entry detail page registry (seven service +
 * three country), each pairing a stable route key + template with its
 * complete ES/EN `DetailPageDefinition`.
 */
export const detailPageRegistry: readonly DetailPageRegistryEntry[] = [
  { routeKey: "air_freight", template: "serviceDetail", content: airFreightContent },
  { routeKey: "ocean_freight", template: "serviceDetail", content: oceanFreightContent },
  { routeKey: "door_to_door", template: "serviceDetail", content: doorToDoorContent },
  { routeKey: "mailbox", template: "serviceDetail", content: mailboxContent },
  { routeKey: "country_venezuela", template: "countryDetail", content: venezuelaContent },
];

/**
 * The exactly-three-entry conversion page registry (quote,
 * contact, registration), each pairing its stable route key with its
 * complete ES/EN `ConversionPageDefinition`.
 */
export const conversionPageRegistry: readonly ConversionPageRegistryEntry[] = [
  { routeKey: "quote", template: "conversion", content: quoteContent },
  { routeKey: "contact", template: "conversion", content: contactContent },
  { routeKey: "registration", template: "conversion", content: registrationContent },
];

/**
 * The exactly-two-entry legal page registry (privacy, terms),
 * each pairing its stable route key with its complete ES/EN
 * `LegalPageDefinition`.
 */
export const legalPageRegistry: readonly LegalPageRegistryEntry[] = [
  { routeKey: "privacy", template: "legal", content: privacyContent },
  { routeKey: "terms", template: "legal", content: termsContent },
];

/**
 * The combined twenty-entry non-Home registry (core [5] + detail
 * [10] + conversion [3] + legal [2]), rendered through the single
 * dynamic catch-all route boundary
 * (`src/app/[locale]/[...segments]/page.tsx`). Derived, not manually
 * duplicated, from the four registries above.
 */
export const pageRegistry: readonly AnyPageRegistryEntry[] = [
  ...corePageRegistry,
  ...detailPageRegistry,
  ...conversionPageRegistry,
  ...legalPageRegistry,
];
