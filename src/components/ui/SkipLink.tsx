import { getTranslations } from "next-intl/server";

/**
 * Skip link, first focusable element in the DOM. Visually hidden until
 * focused (CSS-only, see `src/app/globals.css` .skip-link), then jumps
 * keyboard users past the header to #main-content. Kept as a Server
 * Component -- no event handlers, so no client boundary is needed.
 */
export default async function SkipLink() {
  const t = await getTranslations();

  return (
    <a href="#main-content" className="skip-link">
      {t("skipLink")}
    </a>
  );
}
