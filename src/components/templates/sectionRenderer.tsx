import type { ReactNode } from "react";
import type { AppLocale } from "@/i18n/routing";
import { TextContentSection, ProcessContentSection } from "@/components/page/ContentSection";
import RouteCardGrid from "@/components/page/RouteCardGrid";
import type { TypedSection } from "@/lib/page-registry";

/**
 * Shared typed-section -> component switch used by every core-page template.
 * `faqGroup` sections are intentionally not handled here -- only the Faq
 * template renders them, via the (Client Component) FaqAccordion.
 */
export function renderSection(section: TypedSection, locale: AppLocale, key: string): ReactNode {
  switch (section.kind) {
    case "text":
      return <TextContentSection key={key} section={section} />;
    case "process":
      return <ProcessContentSection key={key} section={section} />;
    case "cardGrid":
      return <RouteCardGrid key={key} locale={locale} section={section} />;
    case "faqGroup":
      return null;
    default:
      return null;
  }
}
