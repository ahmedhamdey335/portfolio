import type { Locale } from "@/content/dictionaries";

export interface AuditInquiryInput {
  locale: Locale;
  businessType: string;
  goal: string;
  name: string;
  businessName: string;
  notes: string;
}

export function sanitizeWhatsappNumber(raw: string): string {
  return raw.replace(/\D/g, "");
}

export function formatInquiryMessage(input: AuditInquiryInput): string {
  const name = input.name.trim();
  const businessName = input.businessName.trim();
  const notes = input.notes.trim();

  if (input.locale === "ar") {
    const lines = [
      "السلام عليكم يا أحمد، أرغب في طلب مراجعة مجانية لعملي:",
      "",
      `• الاسم: ${name || "غير محدد"}`,
      `• اسم المشروع / النشاط: ${businessName || "غير محدد"}`,
      `• نوع النشاط: ${input.businessType}`,
      `• الهدف الرئيسي الآن: ${input.goal}`,
    ];
    if (notes) {
      lines.push(`• تفاصيل إضافية / رابط الحساب أو الموقع: ${notes}`);
    }
    return lines.join("\n");
  }

  const lines = [
    "Hi Ahmed, I'd like to request a Free Business Audit:",
    "",
    `• Name: ${name || "Not specified"}`,
    `• Business / Brand: ${businessName || "Not specified"}`,
    `• Business Type: ${input.businessType}`,
    `• Main Priority: ${input.goal}`,
  ];
  if (notes) {
    lines.push(`• Extra Notes / Link: ${notes}`);
  }
  return lines.join("\n");
}

export function buildWhatsappUrl(
  whatsappNumber: string,
  message: string
): string | null {
  const digits = sanitizeWhatsappNumber(whatsappNumber);
  if (!digits) {
    return null;
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(
  email: string,
  locale: Locale,
  businessName: string,
  message: string
): string {
  const trimmedBiz = businessName.trim();
  const subject =
    locale === "ar"
      ? `طلب مراجعة مجانية للأعمال${trimmedBiz ? ` — ${trimmedBiz}` : ""}`
      : `Free Business Audit Request${trimmedBiz ? ` — ${trimmedBiz}` : ""}`;

  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}
