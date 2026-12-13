import { describe, expect, it } from "vitest";
import { safeJsonLdStringify } from "@/components/page/BreadcrumbStructuredData";

// JSON-LD must be safely serialized before injection into a <script>
// element -- a closing-script sequence embedded in any field must never
// produce a literal `<` in the output.
describe("safeJsonLdStringify", () => {
  it("escapes a closing-script sequence so no literal '<' is emitted", () => {
    const payload = { name: "</script><script>alert(1)</script>" };
    const output = safeJsonLdStringify(payload);
    expect(output).not.toContain("<");
    expect(output).toContain("\\u003c/script>\\u003cscript>alert(1)\\u003c/script>");
  });

  it("produces valid JSON that round-trips to the original value", () => {
    const payload = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "</script>", item: "https://bmenvios.com/es" },
      ],
    };
    const output = safeJsonLdStringify(payload);
    expect(() => JSON.parse(output)).not.toThrow();
    expect(JSON.parse(output)).toEqual(payload);
  });

  it("leaves ordinary content (no '<') unchanged aside from standard JSON escaping", () => {
    const payload = { a: 1, b: "Carga aérea" };
    expect(safeJsonLdStringify(payload)).toBe(JSON.stringify(payload));
  });
});
