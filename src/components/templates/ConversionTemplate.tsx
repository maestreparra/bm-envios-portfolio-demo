import { Box, Typography } from "@mui/material";
import type { AppLocale } from "@/i18n/routing";
import PageContainer from "@/components/ui/PageContainer";
import PageHero from "@/components/page/PageHero";
import Breadcrumbs from "@/components/page/Breadcrumbs";
import DemoDisclosure from "@/components/page/DemoDisclosure";
import UnverifiedContactPanel from "@/components/page/UnverifiedContactPanel";
import LeadDemoForm from "@/features/forms/LeadDemoForm";
import RegistrationDemoForm from "@/features/forms/RegistrationDemoForm";
import { bmColors } from "@/theme/theme";
import type { ConversionPageDefinition } from "@/lib/page-registry";
import { getTranslations } from "next-intl/server";

interface ConversionTemplateProps {
  locale: AppLocale;
  page: ConversionPageDefinition;
}

/**
 * Conversion template: one reusable template family shared by the quote,
 * contact, and registration route keys. Composition: breadcrumb ->
 * image-led hero (one H1, no action) -> visible demo disclosure -> form
 * card + contextual info panel (form first on mobile for the contact
 * variant) -> local success/recoverable-error states live inside the form
 * region itself. Server Component except for the one interactive form
 * island it mounts (`LeadDemoForm` / `RegistrationDemoForm`), per the
 * server/client boundary rule. No `component="main"` -- the layout owns
 * the sole <main id="main-content">.
 */
export default async function ConversionTemplate({ locale, page }: ConversionTemplateProps) {
  const t = await getTranslations({ locale });
  const disclosureId = `${page.routeKey}-demo-disclosure`;

  const form =
    page.variant === "registration" ? (
      <RegistrationDemoForm disclosureId={disclosureId} />
    ) : (
      <LeadDemoForm mode={page.variant} disclosureId={disclosureId} />
    );

  const infoPanel = (
    <Box sx={{ border: `1px solid ${bmColors.slate200}`, borderRadius: "12px", p: { xs: 3, md: 4 }, display: "flex", flexDirection: "column", gap: 1.5 }}>
      <Typography component="h2" sx={{ fontWeight: 700, fontSize: "1.125rem", color: bmColors.slate950 }}>
        {page.infoPanel.heading}
      </Typography>
      {page.infoPanel.paragraphs.map((paragraph, index) => (
        <Typography key={index} sx={{ color: bmColors.slate600, fontSize: "0.9375rem", lineHeight: 1.6 }}>
          {paragraph}
        </Typography>
      ))}
      {page.variant === "contact" && (
        <>
          <UnverifiedContactPanel text={t("forms.contactDisclosure")} />
          <Box component="figure" sx={{ m: 0, mt: 2 }}>
            <Typography component="figcaption" sx={{ fontWeight: 700, mb: 1 }}>
              {locale === "es" ? "Mapa del recorrido de ejemplo" : "Sample route map"}
            </Typography>
            <Box aria-hidden sx={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 28px minmax(0, 1fr)", alignItems: "center", borderRadius: "8px", p: 2, gap: 1, bgcolor: "#eaf3fb", textAlign: "center", color: bmColors.primary900 }}>
              <span>Miami</span><span>→</span><span>Caracas</span>
            </Box>
            <Typography sx={{ mt: 1, fontSize: "0.875rem", color: bmColors.slate600 }}>
              {locale === "es" ? "Esquema ilustrativo del recorrido Miami–Caracas." : "Illustrative diagram of the Miami–Caracas journey."}
            </Typography>
          </Box>
        </>
      )}
    </Box>
  );

  const formCard = (
    <Box sx={{ border: `1px solid ${bmColors.slate200}`, borderRadius: "12px", p: { xs: 3, md: 4 } }}>{form}</Box>
  );

  return (
    <Box>
      <Breadcrumbs locale={locale} items={page.breadcrumb} />
      <PageHero locale={locale} content={page.hero} />
      <PageContainer>
        <Box sx={{ mt: { xs: 4, md: "50px" } }}>
          <DemoDisclosure id={disclosureId} text={t("forms.disclosure")} />
        </Box>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.4fr 1fr" },
            gap: { xs: 4, md: "50px" },
            mt: { xs: 4, md: "50px" },
          }}
        >
          {/* The form card is always first in document order, so it is
              also first when the grid collapses to one column on mobile --
              satisfying "form first on mobile, informational panel follows"
              for the contact variant without any
              CSS `order` override that would desync visual and DOM order. */}
          {formCard}
          {infoPanel}
        </Box>
      </PageContainer>
      <Box sx={{ height: { xs: 40, md: "50px" } }} />
    </Box>
  );
}
