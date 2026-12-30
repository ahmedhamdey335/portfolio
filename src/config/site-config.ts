export const siteConfig = {
  brandName: {
    en: "Ahmed Hamdey",
    ar: "أحمد حمدي",
  },
  monogram: "AH",
  title: {
    en: "Business Development & Digital Systems Partner",
    ar: "شريك تطوير الأعمال والأنظمة الرقمية",
  },
  location: {
    en: "Egypt · Working with MENA & Worldwide Clients",
    ar: "مصر · أعمل مع عملاء في مصر والخليج والمنطقة",
  },
  availability: {
    en: "Accepting 2 new business partners this month",
    ar: "متاح للشراكة مع مشروعين جديدين هذا الشهر",
  },
  contact: {
    email: "hamdey046@gmail.com",
    /**
     * WhatsApp number in international digits only (Egypt +20, leading 0 dropped).
     */
    whatsappNumber: "201014127352",
    /**
     * Formatted phone number and tel: link for direct calls.
     */
    phoneDisplay: "+20 101 412 7352",
    phoneHref: "tel:+201014127352",
    /**
     * LinkedIn profile URL.
     */
    linkedinUrl: "https://www.linkedin.com/in/ahmed-hamdey-21a294248/",
    githubUrl: "https://github.com/ahmedhamdey335",
  },
  projects: {
    giftopiaLiveUrl: "https://giftopia-seven.vercel.app",
    giftopiaRepoUrl: "https://github.com/ahmedhamdey335/giftopia",
    ecommerceRepoUrl: "https://github.com/ahmedhamdey335/e-commerce-platform",
  },
  /**
   * Optional portrait image under /public (e.g. "/images/ahmed-portrait.jpg").
   * Leave as null to display the clean Editorial Studio Identity card.
   */
  avatarPath: null as string | null,
} as const;
