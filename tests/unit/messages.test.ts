import { describe, expect, it } from "vitest";
import esMessages from "@/messages/es.json";
import enMessages from "@/messages/en.json";

function flattenKeys(obj: unknown, prefix = ""): string[] {
  if (typeof obj !== "object" || obj === null) return [prefix];
  return Object.entries(obj as Record<string, unknown>).flatMap(([key, value]) =>
    flattenKeys(value, prefix ? `${prefix}.${key}` : key),
  );
}

describe("Home ES/EN message catalog parity", () => {
  const esKeys = flattenKeys(esMessages).sort();
  const enKeys = flattenKeys(enMessages).sort();

  it("has exact key parity between es.json and en.json", () => {
    expect(enKeys).toEqual(esKeys);
  });

  it("Home hero content differs between locales (real translation, not a copy)", () => {
    expect(esMessages.hero.heading).not.toBe(enMessages.hero.heading);
    expect(esMessages.hero.heading).toContain("Envía");
    expect(enMessages.hero.heading).toContain("Ship");
  });

  it("does not leak TODO(client) placeholders into public-facing Home copy", () => {
    const serialized = JSON.stringify(esMessages) + JSON.stringify(enMessages);
    expect(serialized).not.toMatch(/TODO\(client\)/);
  });
});
