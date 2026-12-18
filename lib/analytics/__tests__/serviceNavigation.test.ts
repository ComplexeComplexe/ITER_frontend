import { beforeEach, describe, expect, it, vi } from "vitest";
import { recordServiceNavigation } from "../serviceNavigation";
import { currentConsent } from "../consent";
vi.mock("../consent", () => ({ currentConsent: vi.fn() }));
beforeEach(() => { window.dataLayer = []; vi.mocked(currentConsent).mockReturnValue({ necessary:true, analytics:true, marketing:false }); });
describe("service navigation measurement", () => {
  it("does not measure without analytics consent", () => { vi.mocked(currentConsent).mockReturnValue({ necessary:true, analytics:false, marketing:true }); recordServiceNavigation("/drh-externalise", "home-hero"); expect(window.dataLayer).toEqual([]); });
  it("keeps only the controlled path and placement", () => { recordServiceNavigation("/drh-externalise?email=private@example.com#personal", "home-hero"); expect(window.dataLayer).toEqual([{ event:"service_navigation", service_family:"rh", placement:"home-hero", target_path:"/drh-externalise", page_variant:"finance-first-rh-2026-10" }]); });
  it("distinguishes the cases link from other links on the guide without copying query strings", () => {
    const original = window.location.href;
    try {
      history.replaceState(null, "", "/ressources/blog/choisir-cabinet-daf-externalise?ref=private");
      recordServiceNavigation("/daf-externalise#preuves", "content");
      recordServiceNavigation("/daf-externalise", "content");
      expect(window.dataLayer).toMatchObject([
        { event: "service_navigation", placement: "daf-guide-cases", target_path: "/daf-externalise" },
        { placement: "content" },
      ]);
      expect(JSON.stringify(window.dataLayer)).not.toContain("private");
      vi.mocked(currentConsent).mockReturnValue({ necessary: true, analytics: false, marketing: true });
      recordServiceNavigation("/daf-externalise#preuves", "content");
      expect(window.dataLayer).toHaveLength(2);
    } finally {
      history.replaceState(null, "", original);
    }
  });
  it("ignores external and unrelated destinations", () => { recordServiceNavigation("https://example.com/drh-externalise", "footer"); recordServiceNavigation("/contact?message=secret", "content"); expect(window.dataLayer).toEqual([]); });
});
