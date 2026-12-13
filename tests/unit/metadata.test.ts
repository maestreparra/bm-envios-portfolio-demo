import { afterEach, describe, expect, it, vi } from "vitest";
import { buildLocalizedMetadata } from "@/lib/metadata";
import { isSiteIndexable } from "@/config/site";

describe("indexing helper", () => {
  const originalEnv = process.env.SITE_INDEXABLE;

  afterEach(() => {
    process.env.SITE_INDEXABLE = originalEnv;
  });

  it("defaults to non-indexable when SITE_INDEXABLE is unset", () => {
    delete process.env.SITE_INDEXABLE;
    expect(isSiteIndexable()).toBe(false);
  });

  it("defaults to non-indexable for any value other than the literal 'true'", () => {
    process.env.SITE_INDEXABLE = "false";
    expect(isSiteIndexable()).toBe(false);
    process.env.SITE_INDEXABLE = "1";
    expect(isSiteIndexable()).toBe(false);
  });

  it("stays non-indexable even when explicitly set to 'true'", () => {
    process.env.SITE_INDEXABLE = "true";
    expect(isSiteIndexable()).toBe(false);
  });
});

describe("buildLocalizedMetadata", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("outputs a canonical URL matching the active locale", () => {
    const es = buildLocalizedMetadata({ locale: "es", path: "", title: "T", description: "D" });
    const en = buildLocalizedMetadata({ locale: "en", path: "", title: "T", description: "D" });
    expect(es.alternates?.canonical).toBe("https://bmenvios.com/es");
    expect(en.alternates?.canonical).toBe("https://bmenvios.com/en");
  });

  it("outputs reciprocal hreflang alternates including x-default pointing to /es", () => {
    const metadata = buildLocalizedMetadata({ locale: "es", path: "", title: "T", description: "D" });
    const languages = metadata.alternates?.languages as Record<string, string>;
    expect(languages.es).toBe("https://bmenvios.com/es");
    expect(languages.en).toBe("https://bmenvios.com/en");
    expect(languages["x-default"]).toBe("https://bmenvios.com/es");
  });

  it("defaults to noindex,nofollow when SITE_INDEXABLE is not set", () => {
    delete process.env.SITE_INDEXABLE;
    const metadata = buildLocalizedMetadata({ locale: "es", path: "", title: "T", description: "D" });
    expect(metadata.robots).toMatchObject({ index: false, follow: false });
  });
});

describe("buildLocalizedMetadata with localizedPaths (translated slugs)", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  const localizedPaths = { es: "/es/nosotros", en: "/en/about-us" };

  it("outputs a self-referencing canonical URL using the real translated slug per locale", () => {
    const es = buildLocalizedMetadata({ locale: "es", localizedPaths, title: "T", description: "D" });
    const en = buildLocalizedMetadata({ locale: "en", localizedPaths, title: "T", description: "D" });
    expect(es.alternates?.canonical).toBe("https://bmenvios.com/es/nosotros");
    expect(en.alternates?.canonical).toBe("https://bmenvios.com/en/about-us");
  });

  it("never derives the English URL by attaching the Spanish slug to /en (or vice versa)", () => {
    const en = buildLocalizedMetadata({ locale: "en", localizedPaths, title: "T", description: "D" });
    expect(en.alternates?.canonical).not.toContain("/en/nosotros");
    const languages = en.alternates?.languages as Record<string, string>;
    expect(languages.es).not.toContain("/es/about-us");
  });

  it("outputs reciprocal hreflang alternates with x-default pointing to the Spanish canonical", () => {
    const metadata = buildLocalizedMetadata({ locale: "en", localizedPaths, title: "T", description: "D" });
    const languages = metadata.alternates?.languages as Record<string, string>;
    expect(languages.es).toBe("https://bmenvios.com/es/nosotros");
    expect(languages.en).toBe("https://bmenvios.com/en/about-us");
    expect(languages["x-default"]).toBe("https://bmenvios.com/es/nosotros");
  });

  it("outputs a localized Open Graph URL and locale", () => {
    const es = buildLocalizedMetadata({ locale: "es", localizedPaths, title: "T", description: "D" });
    const en = buildLocalizedMetadata({ locale: "en", localizedPaths, title: "T", description: "D" });
    expect(es.openGraph?.url).toBe("https://bmenvios.com/es/nosotros");
    expect(es.openGraph?.locale).toBe("es_US");
    expect(en.openGraph?.url).toBe("https://bmenvios.com/en/about-us");
    expect(en.openGraph?.locale).toBe("en_US");
  });

  it("still defaults to noindex,nofollow when SITE_INDEXABLE is unset", () => {
    delete process.env.SITE_INDEXABLE;
    const metadata = buildLocalizedMetadata({ locale: "es", localizedPaths, title: "T", description: "D" });
    expect(metadata.robots).toMatchObject({ index: false, follow: false });
  });

  it("Home's legacy `path` call shape is unchanged (regression)", () => {
    const es = buildLocalizedMetadata({ locale: "es", path: "", title: "T", description: "D" });
    expect(es.alternates?.canonical).toBe("https://bmenvios.com/es");
  });
});

/**
 * The `indexing` parameter is additive and backward compatible -- omitting
 * it (every core/detail/Home call site) behaves exactly as before, and
 * `"always-noindex"` forces noindex,nofollow,nocache regardless of
 * SITE_INDEXABLE.
 */
describe("buildLocalizedMetadata indexing parameter", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  const localizedPaths = { es: "/es/cotizar", en: "/en/get-a-quote" };

  it("applies the noindex portfolio default when indexing is omitted", () => {
    process.env.SITE_INDEXABLE = "true";
    const withoutIndexing = buildLocalizedMetadata({ locale: "es", localizedPaths, title: "T", description: "D" });
    expect(withoutIndexing.robots).toMatchObject({ index: false, follow: false });
  });

  it("'always-noindex' forces noindex,nofollow,nocache even when SITE_INDEXABLE=true", () => {
    process.env.SITE_INDEXABLE = "true";
    const metadata = buildLocalizedMetadata({ locale: "es", localizedPaths, title: "T", description: "D", indexing: "always-noindex" });
    expect(metadata.robots).toEqual({ index: false, follow: false, nocache: true });
  });

  it("'always-noindex' also stays noindex when SITE_INDEXABLE is unset/false", () => {
    delete process.env.SITE_INDEXABLE;
    const unset = buildLocalizedMetadata({ locale: "es", localizedPaths, title: "T", description: "D", indexing: "always-noindex" });
    expect(unset.robots).toMatchObject({ index: false, follow: false });

    process.env.SITE_INDEXABLE = "false";
    const explicitFalse = buildLocalizedMetadata({ locale: "es", localizedPaths, title: "T", description: "D", indexing: "always-noindex" });
    expect(explicitFalse.robots).toMatchObject({ index: false, follow: false });
  });

  it("canonical/hreflang/x-default/OG stay fully localized under always-noindex", () => {
    const metadata = buildLocalizedMetadata({
      locale: "en",
      localizedPaths,
      title: "Get a quote",
      description: "D",
      indexing: "always-noindex",
    });
    expect(metadata.alternates?.canonical).toBe("https://bmenvios.com/en/get-a-quote");
    const languages = metadata.alternates?.languages as Record<string, string>;
    expect(languages.es).toBe("https://bmenvios.com/es/cotizar");
    expect(languages.en).toBe("https://bmenvios.com/en/get-a-quote");
    expect(languages["x-default"]).toBe("https://bmenvios.com/es/cotizar");
    expect(metadata.openGraph?.url).toBe("https://bmenvios.com/en/get-a-quote");
  });
});
