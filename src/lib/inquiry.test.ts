import { describe, expect, it } from "vitest";
import {
  buildMailtoUrl,
  buildWhatsappUrl,
  formatInquiryMessage,
  sanitizeWhatsappNumber,
} from "./inquiry";

describe("inquiry helpers", () => {
  it("sanitizes non-digit characters from WhatsApp numbers", () => {
    expect(sanitizeWhatsappNumber("+20 101-234 5678")).toBe("201012345678");
    expect(sanitizeWhatsappNumber("   ")).toBe("");
  });

  it("formats an English business audit inquiry cleanly", () => {
    const message = formatInquiryMessage({
      locale: "en",
      businessType: "Online Brand / E-Commerce",
      goal: "Launch or upgrade an online store with local payments",
      name: "Karim",
      businessName: "Cairo Craft",
      notes: "Instagram @cairocraft",
    });

    expect(message).toContain("Hi Ahmed, I'd like to request a Free Business Audit:");
    expect(message).toContain("• Name: Karim");
    expect(message).toContain("• Business / Brand: Cairo Craft");
    expect(message).toContain("• Extra Notes / Link: Instagram @cairocraft");
  });

  it("formats an Arabic business audit inquiry cleanly", () => {
    const message = formatInquiryMessage({
      locale: "ar",
      businessType: "براند أونلاين / متجر إلكتروني",
      goal: "إطلاق أو تطوير متجر إلكتروني يدعم الدفع المحلي",
      name: "كريم",
      businessName: "استوديو القاهرة",
      notes: "",
    });

    expect(message).toContain("السلام عليكم يا أحمد");
    expect(message).toContain("• الاسم: كريم");
    expect(message).toContain("• اسم المشروع / النشاط: استوديو القاهرة");
    expect(message).not.toContain("تفاصيل إضافية");
  });

  it("returns null for WhatsApp URL when number is empty, and valid wa.me URL when provided", () => {
    expect(buildWhatsappUrl("", "Hello")).toBeNull();
    expect(buildWhatsappUrl("+20 100 000 0000", "Hi Ahmed!")).toBe(
      "https://wa.me/201000000000?text=Hi%20Ahmed!"
    );
  });

  it("builds a valid encoded mailto URL in both languages", () => {
    const enUrl = buildMailtoUrl(
      "hamdey046@gmail.com",
      "en",
      "Cairo Craft",
      "Line 1\nLine 2"
    );
    expect(enUrl).toContain("mailto:hamdey046@gmail.com?subject=");
    expect(enUrl).toContain(encodeURIComponent("Cairo Craft"));
    expect(enUrl).toContain(encodeURIComponent("Line 1\nLine 2"));

    const arUrl = buildMailtoUrl("hamdey046@gmail.com", "ar", "", "مرحبا");
    expect(arUrl).toContain("mailto:hamdey046@gmail.com?subject=");
    expect(arUrl).toContain(encodeURIComponent("مرحبا"));
  });
});
