import { describe, expect, it } from "vitest";
import { dictionaries } from "./dictionaries";

function collectLeafPaths(obj: unknown, prefix = ""): string[] {
  if (Array.isArray(obj)) {
    return obj.flatMap((item, index) =>
      collectLeafPaths(item, `${prefix}[${index}]`)
    );
  }
  if (obj && typeof obj === "object") {
    return Object.entries(obj).flatMap(([key, value]) =>
      collectLeafPaths(value, prefix ? `${prefix}.${key}` : key)
    );
  }
  return [prefix];
}

describe("bilingual dictionaries", () => {
  it("keeps full structural parity between English and Arabic", () => {
    const enPaths = collectLeafPaths(dictionaries.en);
    const arPaths = collectLeafPaths(dictionaries.ar);
    expect(arPaths).toEqual(enPaths);
  });

  it("has non-empty strings for key sections in both locales", () => {
    for (const locale of ["en", "ar"] as const) {
      const dict = dictionaries[locale];
      expect(dict.meta.title.length).toBeGreaterThan(5);
      expect(dict.services.pillars).toHaveLength(4);
      expect(dict.process.steps).toHaveLength(4);
      expect(dict.process.guarantees).toHaveLength(4);
      expect(dict.caseStudies.giftopia.customerFlow).toHaveLength(4);
      expect(dict.caseStudies.giftopia.staffFlow).toHaveLength(4);
      expect(dict.caseStudies.ecommerce.roles).toHaveLength(3);
    }
  });
});
