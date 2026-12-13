import { expect, it, vi } from "vitest";
import sitemap from "@/app/sitemap";

it("keeps the portfolio sitemap empty even when indexing is enabled in the environment", () => {
  vi.stubEnv("SITE_INDEXABLE", "true");
  try {
    expect(sitemap()).toEqual([]);
  } finally {
    vi.unstubAllEnvs();
  }
});
