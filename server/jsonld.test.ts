import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";

describe("JSON-LD Structured Data", () => {
  const htmlPath = resolve(__dirname, "../client/index.html");
  const html = readFileSync(htmlPath, "utf-8");

  // Extract all JSON-LD script blocks
  const jsonLdBlocks: any[] = [];
  const regex = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
  let match;
  while ((match = regex.exec(html)) !== null) {
    jsonLdBlocks.push(JSON.parse(match[1]));
  }

  it("should have at least 3 JSON-LD blocks (Organization, WebSite, ItemList)", () => {
    expect(jsonLdBlocks.length).toBeGreaterThanOrEqual(3);
  });

  describe("Organization schema", () => {
    const org = jsonLdBlocks.find((b) => b["@type"] === "Organization");

    it("should exist", () => {
      expect(org).toBeDefined();
    });

    it("should have correct @context", () => {
      expect(org["@context"]).toBe("https://schema.org");
    });

    it("should have name Kritrim-ai", () => {
      expect(org.name).toBe("Kritrim-ai");
    });

    it("should have a logo URL", () => {
      expect(org.logo).toBeDefined();
      expect(org.logo).toContain("cloudfront.net");
    });

    it("should have address in Hyderabad", () => {
      expect(org.address).toBeDefined();
      expect(org.address["@type"]).toBe("PostalAddress");
      expect(org.address.addressLocality).toBe("Hyderabad");
      expect(org.address.addressRegion).toBe("Telangana");
      expect(org.address.postalCode).toBe("500049");
      expect(org.address.addressCountry).toBe("IN");
    });

    it("should have a contactPoint with telephone", () => {
      expect(org.contactPoint).toBeDefined();
      expect(org.contactPoint.telephone).toContain("+91");
      expect(org.contactPoint.contactType).toBe("sales");
    });

    it("should have sameAs with LinkedIn", () => {
      expect(org.sameAs).toBeDefined();
      expect(org.sameAs).toContain("https://www.linkedin.com/company/kritrim-ai");
    });

    it("should have knowsAbout topics", () => {
      expect(org.knowsAbout).toBeDefined();
      expect(org.knowsAbout.length).toBeGreaterThan(0);
      expect(org.knowsAbout).toContain("Artificial Intelligence");
    });
  });

  describe("WebSite schema", () => {
    const website = jsonLdBlocks.find((b) => b["@type"] === "WebSite");

    it("should exist", () => {
      expect(website).toBeDefined();
    });

    it("should have name Kritrim-ai", () => {
      expect(website.name).toBe("Kritrim-ai");
    });

    it("should have a publisher", () => {
      expect(website.publisher).toBeDefined();
      expect(website.publisher.name).toBe("Kritrim-ai");
    });
  });

  describe("Services ItemList schema", () => {
    const itemList = jsonLdBlocks.find((b) => b["@type"] === "ItemList");

    it("should exist", () => {
      expect(itemList).toBeDefined();
    });

    it("should have 5 services", () => {
      expect(itemList.numberOfItems).toBe(5);
      expect(itemList.itemListElement.length).toBe(5);
    });

    it("should have correct service names", () => {
      const serviceNames = itemList.itemListElement.map(
        (item: any) => item.item.name
      );
      expect(serviceNames).toContain("AI Strategy & Consulting");
      expect(serviceNames).toContain("Sovereign AI & LCNC Accelerators");
      expect(serviceNames).toContain("AI-Powered Visual Inspection");
      expect(serviceNames).toContain("Agentic Process Automation");
      expect(serviceNames).toContain("ClawBot Strategy & Development");
    });

    it("each service should have a provider", () => {
      itemList.itemListElement.forEach((item: any) => {
        expect(item.item.provider).toBeDefined();
        expect(item.item.provider.name).toBe("Kritrim-ai");
      });
    });

    it("each service should have a serviceType", () => {
      itemList.itemListElement.forEach((item: any) => {
        expect(item.item.serviceType).toBeDefined();
        expect(item.item.serviceType.length).toBeGreaterThan(0);
      });
    });

    it("positions should be sequential 1-5", () => {
      const positions = itemList.itemListElement.map(
        (item: any) => item.position
      );
      expect(positions).toEqual([1, 2, 3, 4, 5]);
    });
  });
});
