export type Locale = "en" | "ar";

export type ServiceId =
  | "ecommerce"
  | "operations"
  | "websites"
  | "growth";

export interface ServicePillar {
  id: ServiceId;
  eyebrow: string;
  title: string;
  summary: string;
  outcomes: readonly string[];
  bestFor: string;
  ctaLabel: string;
}

export interface WorkflowItem {
  title: string;
  detail: string;
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  a11y: {
    skipToContent: string;
    toggleLanguage: string;
    toggleThemeLight: string;
    toggleThemeDark: string;
    openMenu: string;
    closeMenu: string;
  };
  nav: {
    services: string;
    caseStudies: string;
    process: string;
    about: string;
    cta: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    headlineAccent: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    cardRoleLabel: string;
    cardHeading: string;
    cardSummary: string;
    highlights: readonly {
      label: string;
      value: string;
    }[];
    trustStrip: readonly string[];
  };
  beforeAfter: {
    eyebrow: string;
    heading: string;
    subheading: string;
    beforeTab: string;
    afterTab: string;
    beforeBadge: string;
    afterBadge: string;
    beforeItems: readonly WorkflowItem[];
    afterItems: readonly WorkflowItem[];
  };
  services: {
    eyebrow: string;
    heading: string;
    subheading: string;
    bestForLabel: string;
    pillars: readonly ServicePillar[];
  };
  caseStudies: {
    eyebrow: string;
    heading: string;
    subheading: string;
    liveDemoLabel: string;
    sourceCodeLabel: string;
    underTheHoodLabel: string;
    giftopia: {
      badge: string;
      title: string;
      subtitle: string;
      challengeLabel: string;
      challenge: string;
      outcomeLabel: string;
      outcome: string;
      customerTab: string;
      staffTab: string;
      customerFlow: readonly WorkflowItem[];
      staffFlow: readonly WorkflowItem[];
      galleryCaption: string;
      galleryAlts: readonly string[];
      techSummary: string;
      techTags: readonly string[];
    };
    ecommerce: {
      badge: string;
      title: string;
      subtitle: string;
      challengeLabel: string;
      challenge: string;
      outcomeLabel: string;
      outcome: string;
      rolesHeading: string;
      roles: readonly {
        role: string;
        summary: string;
        points: readonly string[];
      }[];
      techSummary: string;
      techTags: readonly string[];
    };
  };
  process: {
    eyebrow: string;
    heading: string;
    subheading: string;
    steps: readonly {
      number: string;
      title: string;
      description: string;
    }[];
    guaranteesHeading: string;
    guarantees: readonly {
      title: string;
      description: string;
    }[];
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: readonly string[];
    principlesTitle: string;
    principles: readonly string[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    subheading: string;
    formTitle: string;
    formSubtitle: string;
    businessTypeLabel: string;
    businessTypes: readonly string[];
    goalLabel: string;
    goals: Record<ServiceId, string>;
    nameLabel: string;
    namePlaceholder: string;
    businessNameLabel: string;
    businessNamePlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    previewLabel: string;
    sendWhatsapp: string;
    sendEmail: string;
    copyMessage: string;
    copiedFeedback: string;
    whatsappSetupNote: string;
    directTitle: string;
    directSubtitle: string;
    emailCardLabel: string;
    whatsappCardLabel: string;
    phoneCardLabel: string;
    whatsappPendingValue: string;
    linkedinCardLabel: string;
    githubCardLabel: string;
    responseExpectation: string;
    nameRequiredHint: string;
  };
  footer: {
    tagline: string;
    rights: string;
  };
}

export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    meta: {
      title: "Ahmed Hamdey — Business Development & Digital Systems Partner",
      description:
        "Faculty of Commerce (Business Administration) graduate & digital systems partner helping growing businesses replace manual chaos with online stores, operations dashboards, and measurable commercial growth.",
    },
    a11y: {
      skipToContent: "Skip to main content",
      toggleLanguage: "Switch language to Arabic",
      toggleThemeLight: "Switch to light mode",
      toggleThemeDark: "Switch to dark mode",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
    },
    nav: {
      services: "Services",
      caseStudies: "Case Studies",
      process: "How I Work",
      about: "About",
      cta: "Free Business Audit",
    },
    hero: {
      eyebrow: "Business Development & Digital Systems Partner",
      headline: "Turn your growing business into a system that ",
      headlineAccent: "sells & runs smoothly.",
      subheadline:
        "I partner directly with business owners to solve commercial and operational bottlenecks—replacing scattered DMs, manual pricing, and messy spreadsheets with tailored online stores, local payment flows, and crystal-clear operations dashboards.",
      primaryCta: "Get a Free Business Audit",
      secondaryCta: "See Real Case Studies",
      cardRoleLabel: "Business Admin & Digital Systems Partner",
      cardHeading: "Built for real commercial growth — not tech jargon.",
      cardSummary:
        "Faculty of Commerce (Business Administration) foundation paired with hands-on software engineering—giving you one dedicated partner from business diagnosis to production launch.",
      highlights: [
        {
          label: "Academic & Business Foundation",
          value: "B.Sc. Commerce — Business Administration",
        },
        {
          label: "Local Payment Fluency",
          value: "InstaPay · Vodafone Cash · Paymob",
        },
        {
          label: "Execution Stack",
          value: "Online Stores, Dashboards & AI Automation",
        },
        {
          label: "Engagement",
          value: "Direct 1-on-1 Partner — English & Arabic",
        },
      ],
      trustStrip: [
        "Plain business language",
        "100% system ownership",
        "Weekly live previews",
        "Built for Egypt & MENA commerce",
      ],
    },
    beforeAfter: {
      eyebrow: "The Business Shift",
      heading: "What changes when you replace manual chaos with a real system",
      subheading:
        "Most profitable brands hit a ceiling when every order still lives in WhatsApp chats, voice notes, and spreadsheets. Compare the difference.",
      beforeTab: "Before: Manual Chaos",
      afterTab: "After: Growth System",
      beforeBadge: "Where sales leak",
      afterBadge: "Built to scale",
      beforeItems: [
        {
          title: "Repetitive DM back-and-forth",
          detail:
            "Spending hours manually quoting custom prices and answering the same sizing or availability questions every evening.",
        },
        {
          title: "Unverified transfer screenshots",
          detail:
            "Digging through WhatsApp chats to match InstaPay or Vodafone Cash receipts to the right customer order.",
        },
        {
          title: "Lost orders & workshop bottlenecks",
          detail:
            "Forgetting special customer notes, losing track of which items are in production, and missing delivery promises.",
        },
        {
          title: "Guessing your numbers",
          detail:
            "Not knowing which products drive profit, where customers drop off, or which ads actually bring paying buyers.",
        },
      ],
      afterItems: [
        {
          title: "Self-serve ordering & instant quotes",
          detail:
            "Customers pick options, personalize their piece, and see accurate, server-verified pricing 24/7 without waiting for a reply.",
        },
        {
          title: "Structured payment verification",
          detail:
            "Receipts, reference numbers, and online gateway checkouts land directly on the order record for 1-click staff confirmation.",
        },
        {
          title: "One calm operations dashboard",
          detail:
            "Every order moves cleanly from confirmed → production → quality check → delivery with zero lost notes.",
        },
        {
          title: "Clear visibility & conversion tracking",
          detail:
            "Track funnels, revenue, top products, and marketing pixels so every growth decision is backed by real data.",
        },
      ],
    },
    services: {
      eyebrow: "How I Help Businesses Grow",
      heading: "Four focused ways we can upgrade your revenue and operations",
      subheading:
        "Every engagement starts with your business bottleneck first — then we build the leanest, highest-impact solution to solve it.",
      bestForLabel: "Best for",
      pillars: [
        {
          id: "ecommerce",
          eyebrow: "01 · Revenue Engine",
          title: "Custom Online Stores & E-Commerce",
          summary:
            "Move beyond Instagram DMs with a tailored store designed around how your products are actually bought, priced, and delivered.",
          outcomes: [
            "Custom product builders, variants, and automatic price calculation",
            "Seamless Egypt & MENA payments: InstaPay, Vodafone Cash, Paymob & COD",
            "Fast mobile-first checkout built to convert social media traffic",
          ],
          bestFor: "Product brands, made-to-order shops, retail & D2C businesses",
          ctaLabel: "Discuss an Online Store",
        },
        {
          id: "operations",
          eyebrow: "02 · Time & Control",
          title: "Business Operations & Admin Dashboards",
          summary:
            "Replace fragile Excel sheets and scattered messages with a private control panel built around your team's real daily workflow.",
          outcomes: [
            "Order queues, payment verification, stock alerts & role permissions",
            "Customer proof approvals, quality-control checklists & printable sheets",
            "Executive KPI, funnel, and sales reports in one glance",
          ],
          bestFor: "Growing teams losing hours every week to manual tracking",
          ctaLabel: "Streamline My Operations",
        },
        {
          id: "websites",
          eyebrow: "03 · Trust & Leads",
          title: "High-Converting Websites & Landing Pages",
          summary:
            "Give your business an authoritative online presence that earns instant trust and turns visitors into booked calls or WhatsApp leads.",
          outcomes: [
            "Clear commercial positioning in English, Arabic (RTL), or both",
            "Fast, polished mobile experience that feels like a market leader",
            "Guided WhatsApp & booking flows designed to qualify serious leads",
          ],
          bestFor: "Service businesses, clinics, agencies, B2B & local brands",
          ctaLabel: "Upgrade My Website",
        },
        {
          id: "growth",
          eyebrow: "04 · Scale & Efficiency",
          title: "Digital Growth, Automation & Analytics",
          summary:
            "Audit where your business is leaking time or sales, automate repetitive tasks with modern AI & workflows, and measure every campaign.",
          outcomes: [
            "End-to-end digital workflow audit & practical roadmap",
            "SEO foundations, Meta/Google tracking pixels & conversion tuning",
            "Smart AI-powered automations that help a lean team punch above its weight",
          ],
          bestFor: "Owners ready to scale marketing and eliminate repetitive bottlenecks",
          ctaLabel: "Plan a Growth Audit",
        },
      ],
    },
    caseStudies: {
      eyebrow: "Real Systems Built",
      heading: "Proof in practice, not promises",
      subheading:
        "No fabricated client numbers or generic templates — explore real production-grade business systems built from the ground up.",
      liveDemoLabel: "Explore Live Storefront",
      sourceCodeLabel: "View Repository",
      underTheHoodLabel: "Under the hood (for technical reviewers)",
      giftopia: {
        badge: "Flagship Case Study · Made-to-Order Commerce & Workshop Ops",
        title: "Giftopia — Custom Keepsake Studio & Workshop Platform",
        subtitle:
          "A complete made-to-order resin gift brand system combining a self-serve customer Design Studio with a full internal staff workshop panel.",
        challengeLabel: "The business problem",
        challenge:
          "Custom handmade brands normally drown in WhatsApp messages — manually explaining options, checking incompatible choices, quoting prices by hand, verifying InstaPay transfers, sending design proofs, and tracking workshop progress in notebooks.",
        outcomeLabel: "The system delivered",
        outcome:
          "An end-to-end storefront and operations hub where customers build and price their own piece online, upload payment proof or pay by gateway, approve their personalization preview, and track delivery — while staff run the entire workshop from one dashboard.",
        customerTab: "Customer Buying Journey",
        staffTab: "Workshop Staff Dashboard",
        customerFlow: [
          {
            title: "6-Step Custom Design Studio",
            detail:
              "Customers choose base item, mold, mood, colors, inserts, and custom text — with automatic compatibility rules so impossible combinations never reach checkout.",
          },
          {
            title: "Instant Server-Verified Quotes",
            detail:
              "Accurate EGP pricing is calculated automatically on the server with time-limited quotes and saved resumable drafts.",
          },
          {
            title: "Local & Online Payment Flows",
            detail:
              "Built for real Egyptian buyers: manual InstaPay & Vodafone Cash transfer receipt uploads alongside signed Paymob online gateway support.",
          },
          {
            title: "Pre-Production Proof Approval & Tracking",
            detail:
              "Customers review and approve (or request changes on) their personalization preview before crafting starts, plus submit evidence-backed refund claims if eligible.",
          },
        ],
        staffFlow: [
          {
            title: "1-Click Payment Verification Queue",
            detail:
              "Staff inspect uploaded InstaPay / Vodafone Cash receipts and reference numbers directly inside /admin/payments before releasing orders to production.",
          },
          {
            title: "Workshop Queue & Printable Production Sheets",
            detail:
              "Schedule orders around capacity, manage blackout calendar dates, follow step-by-step checklists, and upload quality-control photos before shipping.",
          },
          {
            title: "Proof Revision & Refund Resolution Desk",
            detail:
              "Upload revised personalization proofs and review customer refund claims with attached photos from one structured workflow.",
          },
          {
            title: "Live Catalog Control & Executive Reports",
            detail:
              "Toggle material stock availability instantly and monitor admin-only KPI, funnel, and variance reports.",
          },
        ],
        galleryCaption: "Actual catalog visuals from the Giftopia storefront",
        galleryAlts: [
          "Giftopia handmade resin necklace keepsake",
          "Giftopia custom pearl resin tray",
          "Giftopia ocean-themed custom resin notebook",
          "Giftopia black and gold personalized keychain",
        ],
        techSummary:
          "Built as a production-ready dual-app architecture: Next.js 16 (App Router, React 19, TypeScript, Tailwind CSS v4) storefront & /admin panel paired with a Laravel 11 JSON API, Sanctum role-based auth, MySQL 8, queue worker & scheduler, automated PHPUnit + Vitest suites, and a single-VPS Docker Compose + Caddy HTTPS deployment stack.",
        techTags: [
          "Next.js 16",
          "Laravel 11",
          "MySQL 8",
          "InstaPay & Paymob",
          "Docker + Caddy TLS",
          "Automated Tests",
        ],
      },
      ecommerce: {
        badge: "Case Study · Multi-Role Retail & Seller Platform",
        title: "Multi-Role E-Commerce Platform",
        subtitle:
          "A structured online commerce system separating Customer shopping, Seller product management, and Admin oversight with strict stock and permission controls.",
        challengeLabel: "The business problem",
        challenge:
          "When retail businesses grow beyond one person or onboard multiple sellers, sharing one flat admin login leads to accidental edits, oversold stock, and confusing order fulfillment.",
        outcomeLabel: "The system delivered",
        outcome:
          "A clean three-role commerce engine with stock-checked carts, verified shipping addresses, seller-isolated product catalogs, and centralized admin order governance — ready for both web storefronts and mobile app APIs.",
        rolesHeading: "How each business role operates cleanly",
        roles: [
          {
            role: "Customer Experience",
            summary: "Smooth, reliable path from discovery to repeat orders.",
            points: [
              "Search, filter, and browse categorized catalogs",
              "Real-time stock-checked cart and automatic stock deduction at checkout",
              "Saved shipping address book & personal order history",
            ],
          },
          {
            role: "Seller Portal",
            summary: "Focused control over their own inventory — nothing else.",
            points: [
              "Create, update, and manage only their own product listings",
              "Policy-enforced isolation so sellers never touch another seller's items",
              "Dedicated view of incoming orders containing their products",
            ],
          },
          {
            role: "Business Admin",
            summary: "Full bird's-eye control across the entire operation.",
            points: [
              "Manage global categories and moderate any product listing",
              "Track every customer order across the platform",
              "Control order fulfillment status transitions end to end",
            ],
          },
        ],
        techSummary:
          "Engineered with Laravel 12, Sanctum bearer authentication, custom CheckRole middleware + granular Laravel Policies (Product, Order, Address), Blade storefront views, documented REST API with Postman collection, Docker setup, and PHPUnit feature & policy test suites.",
        techTags: [
          "Laravel 12",
          "Role-Based Access",
          "REST API + Blade UI",
          "Stock Protection",
          "Docker",
          "PHPUnit Suites",
        ],
      },
    },
    process: {
      eyebrow: "Transparent Partnership",
      heading: "A calm, structured process designed for busy owners",
      subheading:
        "You never have to manage developers or guess what is happening. We move in clear weekly milestones.",
      steps: [
        {
          number: "01",
          title: "Free 15-Min Business Audit",
          description:
            "We look at how your business currently gets leads, takes orders, and tracks work — and identify the single highest-ROI upgrade.",
        },
        {
          number: "02",
          title: "Clear Blueprint & Fixed Scope",
          description:
            "You receive a plain-language plan covering exact features, timeline, and investment before a single line of work begins.",
        },
        {
          number: "03",
          title: "Build With Weekly Previews",
          description:
            "Using modern engineering and AI-accelerated workflows, you review working live previews every week and give feedback early.",
        },
        {
          number: "04",
          title: "Launch, Handover & Growth",
          description:
            "We launch smoothly, train you or your staff to run the dashboard confidently, and stay available for ongoing growth improvements.",
        },
      ],
      guaranteesHeading: "What you can always count on",
      guarantees: [
        {
          title: "Zero confusing tech jargon",
          description:
            "Every decision is explained in terms of customer experience, time saved, and business impact.",
        },
        {
          title: "Built for local realities",
          description:
            "First-class support for Arabic RTL, mobile buyers, InstaPay, Vodafone Cash, Paymob, and WhatsApp workflows.",
        },
        {
          title: "You own 100% of your system",
          description:
            "Your domain, data, customer list, and source code belong completely to your business — no lock-in traps.",
        },
        {
          title: "Direct solo-partner accountability",
          description:
            "You speak directly with the person designing and building your system — fast answers, consistent quality.",
        },
      ],
    },
    about: {
      eyebrow: "Who You're Working With",
      heading: "Business-first thinking — backed by hands-on systems engineering.",
      paragraphs: [
        "I'm Ahmed Hamdey, a Faculty of Commerce (Business Administration) graduate and independent Business Development & Digital Systems Partner based in Egypt. My big-picture focus is business administration, operations, and commercial growth—and software engineering is one of my core execution stacks.",
        "That combination matters because business owners don't care about code for its own sake. You care about converting more leads into paying customers, protecting margins, stopping order mistakes, verifying payments effortlessly, and getting hours of your week back.",
        "Instead of handing you theoretical advice—or fragile templates that break when orders pick up—I diagnose the real commercial bottleneck and build the complete storefront, dashboard, or AI-accelerated workflow that solves it.",
      ],
      principlesTitle: "Why clients prefer a Business Admin + Systems partner",
      principles: [
        "Business administration & commercial strategy paired with production-grade software execution",
        "Fast iteration powered by disciplined engineering + modern AI tools",
        "Honest advice — if a simpler operational fix saves you money, I'll tell you",
      ],
    },
    contact: {
      eyebrow: "Start With Clarity",
      heading: "Request your Free Business Audit",
      subheading:
        "Tell me briefly about your business and biggest bottleneck. This builds a clean summary you can send straight to me — zero pressure, zero sales pitch.",
      formTitle: "Guided Business Inquiry",
      formSubtitle:
        "Takes 30 seconds — generates a structured message ready for WhatsApp or Email.",
      businessTypeLabel: "1. What kind of business do you run?",
      businessTypes: [
        "Online Brand / E-Commerce",
        "Service Business / Clinic",
        "Local Shop / Food / Retail",
        "Growing Company / Other",
      ],
      goalLabel: "2. What is your #1 priority right now?",
      goals: {
        ecommerce: "Launch or upgrade an online store with local payments",
        operations: "Replace WhatsApp/Excel tracking with an operations dashboard",
        websites: "Build a high-converting website or landing page",
        growth: "Audit my workflow, SEO, tracking & digital growth",
      },
      nameLabel: "Your Name",
      namePlaceholder: "e.g., Karim Mahmoud",
      businessNameLabel: "Business / Brand Name",
      businessNamePlaceholder: "e.g., Cairo Craft Studio",
      notesLabel: "Short notes or link to your Instagram / current site (optional)",
      notesPlaceholder:
        "Tell me a bit about how you currently handle orders or leads...",
      previewLabel: "Your ready-to-send message preview",
      sendWhatsapp: "Send via WhatsApp",
      sendEmail: "Send via Email",
      copyMessage: "Copy Message",
      copiedFeedback: "Copied to clipboard!",
      whatsappSetupNote:
        "Tip: WhatsApp direct link activates automatically once your number is added in src/config/site-config.ts. Email and Copy Message work right now.",
      directTitle: "Prefer to reach out directly?",
      directSubtitle:
        "Reach out via whichever channel is easiest for you — in English or Arabic.",
      emailCardLabel: "Direct Email",
      whatsappCardLabel: "WhatsApp",
      phoneCardLabel: "Phone Call",
      whatsappPendingValue: "Add your number in site-config.ts",
      linkedinCardLabel: "LinkedIn",
      githubCardLabel: "GitHub Portfolio",
      responseExpectation: "Typical response time: within 24 hours.",
      nameRequiredHint: "Add your name above for a personalized greeting (optional).",
    },
    footer: {
      tagline: "Helping growing businesses turn manual chaos into calm, scalable digital systems.",
      rights: "All rights reserved.",
    },
  },

  ar: {
    meta: {
      title: "أحمد حمدي — شريك تطوير الأعمال والأنظمة الرقمية",
      description:
        "خريج كلية التجارة (إدارة أعمال) وشريك تطوير أعمال وأنظمة رقمية أساعد المشاريع النامية على تحويل الفوضى اليدوية إلى متاجر احترافية ولوحات تشغيل منظمة ونمو تجاري حقيقي.",
    },
    a11y: {
      skipToContent: "انتقل إلى المحتوى الرئيسي",
      toggleLanguage: "التبديل إلى اللغة الإنجليزية",
      toggleThemeLight: "التبديل إلى الوضع الفاتح",
      toggleThemeDark: "التبديل إلى الوضع الداكن",
      openMenu: "فتح قائمة التنقل",
      closeMenu: "إغلاق قائمة التنقل",
    },
    nav: {
      services: "الخدمات",
      caseStudies: "نماذج الأعمال",
      process: "آلية العمل",
      about: "عني",
      cta: "مراجعة مجانية لعملك",
    },
    hero: {
      eyebrow: "شريك تطوير الأعمال والأنظمة الرقمية",
      headline: "حوّل مشروعك المتنامي إلى نظام رقمي ",
      headlineAccent: "يبيع وينظّم عملك بسلاسة.",
      subheadline:
        "أعمل معك مباشرة كشريك تطوير أعمال وأنظمة رقمية لحل اختناقات المبيعات والتشغيل—واستبدال تشتّت رسائل إنستجرام وواتساب وملفات الإكسل بمتجر مخصص، ووسائل دفع محلية، ولوحة تحكم واضحة تمنحك السيطرة الكاملة.",
      primaryCta: "اطلب مراجعة مجانية لعملك",
      secondaryCta: "استعرض نماذج الأعمال",
      cardRoleLabel: "شريك إدارة وتطوير الأعمال والأنظمة",
      cardHeading: "حلول مصممة لزيادة مبيعاتك — بدون تعقيد تقني.",
      cardSummary:
        "أساس أكاديمي في إدارة الأعمال (كلية التجارة) مدعوم بخبرة عملية قوية في بناء الأنظمة البرمجية—شريك واحد معك من تشخيص احتياجات مشروعك حتى الإطلاق الفعلي.",
      highlights: [
        {
          label: "الخلفية الأكاديمية والتجارية",
          value: "بكالوريوس تجارة — إدارة أعمال",
        },
        {
          label: "دعم كامل للدفع المحلي",
          value: "إنستا باي · فودافون كاش · باي موب",
        },
        {
          label: "أدوات التنفيذ التقني",
          value: "متاجر مخصصة، لوحات تشغيل، وأتمتة AI",
        },
        {
          label: "أسلوب الشراكة",
          value: "تواصل مباشر ١ إلى ١ — العربية والإنجليزية",
        },
      ],
      trustStrip: [
        "لغة أعمال واضحة بدون تعقيد",
        "ملكية كاملة ١٠٠٪ لنظامك وبياناتك",
        "معاينات أسبوعية حيّة للتقدم",
        "مصمم لواقع السوق المصري والخليجي",
      ],
    },
    beforeAfter: {
      eyebrow: "الفرق الحقيقي في عملك",
      heading: "ماذا يتغيّر عندما تنتقل من الإدارة اليدوية إلى نظام متكامل؟",
      subheading:
        "معظم المشاريع الناجحة تصل إلى سقف للنمو عندما يظل كل طلب معتمداً على الرد اليدوي والرسائل المتناثرة. لاحظ الفارق اليومي.",
      beforeTab: "قبل: فوضى العمل اليدوي",
      afterTab: "بعد: نظام جاهز للنمو",
      beforeBadge: "حيث تضيع المبيعات",
      afterBadge: "مصمم للتوسع",
      beforeItems: [
        {
          title: "ساعات ضائعة في تكرار نفس الردود",
          detail:
            "حساب الأسعار يدوياً لكل عميل على الخاص وتكرار نفس التفاصيل حول الخيارات والمقاسات كل يوم.",
        },
        {
          title: "ملاحقة إيصالات التحويل في المحادثات",
          detail:
            "البحث وسط عشرات الرسائل لمطابقة تحويلات إنستا باي أو فودافون كاش مع الطلب الصحيح.",
        },
        {
          title: "طلبات منسيّة وتأخير في التسليم",
          detail:
            "ضياع ملاحظات التخصيص المهمة، وعدم وضوح أي طلب قيد التنفيذ وأيها جاهز للشحن.",
        },
        {
          title: "قرارات مبنية على التخمين",
          detail:
            "غياب رؤية واضحة لأكثر المنتجات ربحاً، أو أسباب توقف العملاء قبل إتمام الطلب، أو عائد الإعلانات.",
        },
      ],
      afterItems: [
        {
          title: "طلب ذاتي وتسعير فوري ٢٤/٧",
          detail:
            "يختار العميل تفاصيل طلبه ويحصل على سعر دقيق ومعتمد تلقائياً في أي وقت دون انتظار رد.",
        },
        {
          title: "تأكيد دفع منظم وسريع",
          detail:
            "تصل إيصالات إنستا باي وفودافون كاش أو الدفع الإلكتروني مرتبطة مباشرة بالطلب لتأكيدها بضغطة زر.",
        },
        {
          title: "لوحة تشغيل واحدة واضحة",
          detail:
            "يتحرك كل طلب بسلاسة من التأكيد إلى التنفيذ ثم فحص الجودة والشحن دون ضياع أي تفصيلة.",
        },
        {
          title: "أرقام دقيقة وتتبّع للنمو",
          detail:
            "تقارير مبيعات ومؤشرات أداء وربط كامل بأدوات التحليل والإعلانات لتنمّي مشروعك بثقة.",
        },
      ],
    },
    services: {
      eyebrow: "كيف أساعد مشروعك على النمو",
      heading: "أربع مسارات عملية لرفع مبيعاتك وتنظيم تشغيلك",
      subheading:
        "نبدأ دائماً بفهم أكبر عقبة تواجه عملك اليوم، ثم نبني الحل الأذكى والأسرع أثراً على أرباحك ووقتك.",
      bestForLabel: "مثالي لـ",
      pillars: [
        {
          id: "ecommerce",
          eyebrow: "٠١ · محرك المبيعات",
          title: "المتاجر الإلكترونية والطلبات المخصصة",
          summary:
            "انتقل من البيع العشوائي عبر الرسائل إلى متجر احترافي مصمم ليناسب طبيعة منتجاتك وتسعيرك وطريقة توصيلك.",
          outcomes: [
            "صفحات طلب مخصصة وحساب تلقائي ودقيق للأسعار والخيارات",
            "دعم كامل لوسائل الدفع المحلية: إنستا باي، فودافون كاش، باي موب، والدفع عند الاستلام",
            "تجربة شراء سريعة ومهيأة للهاتف لتحويل متابعي السوشيال ميديا إلى مشترين",
          ],
          bestFor: "العلامات التجارية، منتجات الهاند ميد والتخصيص، ومحلات التجزئة",
          ctaLabel: "ناقش فكرة متجرك",
        },
        {
          id: "operations",
          eyebrow: "٠٢ · الوقت والسيطرة",
          title: "لوحات التحكم وأنظمة إدارة التشغيل",
          summary:
            "استبدل ملفات الإكسل المعرضة للأخطاء بلوحة إدارة خاصة تناسب سير عمل فريقك اليومي وتوفر ساعات كل أسبوع.",
          outcomes: [
            "إدارة الطلبات، مراجعة التحويلات، تنبيهات المخزون وصلاحيات الموظفين",
            "اعتماد عينات التصميم مع العميل، فحص الجودة، وطباعة أوامر التشغيل",
            "تقارير مبيعات ومؤشرات أداء واضحة تساعدك على اتخاذ القرار",
          ],
          bestFor: "المشاريع النامية التي تضيع ساعات أسبوعياً في المتابعة اليدوية",
          ctaLabel: "نظّم إدارة مشروعك",
        },
        {
          id: "websites",
          eyebrow: "٠٣ · الثقة والعملاء الجدد",
          title: "المواقع الاحترافية وصفحات الهبوط البيعية",
          summary:
            "امنح نشاطك التجاري واجهة رقمية تعكس احترافيتك، وتكسب ثقة العميل من النظرة الأولى، وتحول الزوار إلى حجوزات وطلبات.",
          outcomes: [
            "صياغة تجارية واضحة بالعربية (RTL متقن) أو الإنجليزية أو كليهما",
            "تصميم سريع وأنيق على الهاتف يعكس قيمة علامتك التجارية",
            "مسارات تواصل ذكية عبر واتساب أو الحجز لتأهيل العملاء الجادين",
          ],
          bestFor: "مقدمي الخدمات، العيادات، الشركات، والعلامات المحلية",
          ctaLabel: "طوّر موقعك الآن",
        },
        {
          id: "growth",
          eyebrow: "٠٤ · التوسع والكفاءة",
          title: "النمو الرقمي والأتمتة وتحليلات الأداء",
          summary:
            "مراجعة شاملة لمواضع هدر الوقت والمبيعات، وأتمتة المهام المتكررة باستخدام الذكاء الاصطناعي، وضبط التتبع والظهور في البحث.",
          outcomes: [
            "تحليل شامل لمسار عملك الحالي وخارطة طريق عملية للتحول الرقمي",
            "تحسين الظهور في محركات البحث (SEO) وربط بيكسل ميتا وتحليلات جوجل",
            "أتمتة ذكية مدعومة بالذكاء الاصطناعي تضاعف إنتاجية فريقك بأقل تكلفة",
          ],
          bestFor: "أصحاب الأعمال المستعدين لمضاعفة الإعلانات والتخلص من الاختناقات",
          ctaLabel: "ابدأ مراجعة النمو",
        },
      ],
    },
    caseStudies: {
      eyebrow: "أنظمة حقيقية تم بناؤها",
      heading: "أعمال واقعية تثبت القدرة على التنفيذ",
      subheading:
        "بدون أرقام وهمية أو آراء عملاء مختلقة — استكشف أنظمة تجارية متكاملة مصممة لتشغيل مشاريع حقيقية من الألف إلى الياء.",
      liveDemoLabel: "تصفح المتجر المباشر",
      sourceCodeLabel: "استعراض الكود على GitHub",
      underTheHoodLabel: "التفاصيل التقنية (للمراجعين التقنيين)",
      giftopia: {
        badge: "نموذج رئيسي · متجر طلبات مخصصة وتشغيل ورشة متكامل",
        title: "Giftopia — منصة الهدايا المخصصة وإدارة الورشة",
        subtitle:
          "نظام متكامل لبراند هدايا ريزن مصنوعة حسب الطلب، يجمع بين استوديو تصميم تفاعلي للعميل ولوحة تشغيل شاملة لفريق الورشة.",
        challengeLabel: "التحدي التجاري",
        challenge:
          "مشاريع الهدايا والمنتجات المخصصة تغرق عادةً في رسائل واتساب: شرح الخيارات يدوياً، التحقق من توافق الخامات، التسعير اليدوي، مراجعة إيصالات إنستا باي، اعتماد البروفات، ومتابعة الورشة في دفاتر ورقية.",
        outcomeLabel: "الحل الذي تم بناؤه",
        outcome:
          "متجر ولوحة تشغيل موحّدة: يصمم العميل قطعته ويحصل على سعر معتمد فوراً، يرفع إيصال التحويل أو يدفع أونلاين، يعتمد بروفة الاسم قبل التصنيع، ويتابع حالة الطلب — بينما يدير الفريق الورشة كلها من مكان واحد.",
        customerTab: "رحلة العميل في المتجر",
        staffTab: "لوحة تشغيل الورشة للفريق",
        customerFlow: [
          {
            title: "استوديو تصميم تفاعلي من ٦ خطوات",
            detail:
              "يختار العميل القطعة والقالب والألوان والإضافات والنص المخصص، مع قواعد توافق ذكية تمنع أي اختيار غير متاح قبل الدفع.",
          },
          {
            title: "تسعير تلقائي فوري ومضمون",
            detail:
              "يُحسب السعر بالجنيه المصري بدقة على الخادم مع عروض أسعار محددة المدة وإمكانية حفظ المسودة والعودة لها لاحقاً.",
          },
          {
            title: "دفع محلي وإلكتروني مرن",
            detail:
              "مصمم خصيصاً للمشتري المصري: رفع إيصال ورقم مرجعي لتحويلات إنستا باي وفودافون كاش إلى جانب بوابة Paymob الإلكترونية.",
          },
          {
            title: "اعتماد البروفة قبل التنفيذ ومتابعة الطلب",
            detail:
              "يراجع العميل بروفة التخصيص ويعتمدها أو يطلب تعديلها قبل بدء التصنيع، مع نظام منظم لطلبات الاسترجاع الموثقة بالصور.",
          },
        ],
        staffFlow: [
          {
            title: "مراجعة وتأكيد التحويلات بضغطة زر",
            detail:
              "يراجع الفريق إيصالات إنستا باي وفودافون كاش والأرقام المرجعية داخل لوحة المدفوعات قبل تحويل الطلب إلى الورشة.",
          },
          {
            title: "طابور الإنتاج وأوراق التشغيل للطباعة",
            detail:
              "جدولة الطلبات، إدارة أيام الإغلاق في التقويم، قوائم فحص واضحة، ورفع صور فحص الجودة (QC) قبل الشحن.",
          },
          {
            title: "إدارة تعديلات البروفات والاسترجاع",
            detail:
              "رفع بروفات معدّلة للعميل ومراجعة طلبات الاسترجاع بالصور المرفقة ضمن مسار عمل واحد منظم.",
          },
          {
            title: "تحكم لحظي بالخامات وتقارير الأداء",
            detail:
              "تفعيل أو إيقاف توفر الخامات والمنتجات فوراً، مع تقارير مؤشرات أداء ومراحل البيع مخصصة للإدارة.",
          },
        ],
        galleryCaption: "صور حقيقية من كتالوج متجر Giftopia",
        galleryAlts: [
          "سلسلة ريزن مصنوعة يدوياً من متجر Giftopia",
          "صينية ريزن لؤلؤية مخصصة من Giftopia",
          "دفتر ملاحظات بتصميم البحر من Giftopia",
          "ميدالية مفاتيح بالأسود والذهبي مخصصة من Giftopia",
        ],
        techSummary:
          "مبني بمعمارية إنتاجية متكاملة: واجهة متجر ولوحة تحكم بـ Next.js 16 (React 19 و TypeScript و Tailwind CSS v4) متصلة بواجهة برمجية Laravel 11 وقاعدة بيانات MySQL 8 وصلاحيات Sanctum وعمليات خلفية، مع اختبارات آلية (PHPUnit و Vitest) وحزمة تشغيل إنتاجية عبر Docker Compose و Caddy HTTPS.",
        techTags: [
          "Next.js 16",
          "Laravel 11",
          "MySQL 8",
          "InstaPay & Paymob",
          "Docker + Caddy TLS",
          "اختبارات آلية",
        ],
      },
      ecommerce: {
        badge: "نموذج أعمال · منصة تجارة إلكترونية متعددة الصلاحيات",
        title: "منصة التجارة الإلكترونية متعددة الأدوار",
        subtitle:
          "نظام بيع إلكتروني منظم يفصل بوضوح بين تجربة المشتري، وإدارة منتجات البائعين، وإشراف الإدارة المركزية مع حماية دقيقة للمخزون.",
        challengeLabel: "التحدي التجاري",
        challenge:
          "عندما يكبر المتجر وينضم إليه أكثر من بائع أو موظف، يؤدي استخدام حساب إدارة واحد إلى أخطاء في التعديل، وبيع منتجات نفدت من المخزون، وتشابك في متابعة الطلبات.",
        outcomeLabel: "الحل الذي تم بناؤه",
        outcome:
          "محرك تجارة بثلاث صلاحيات واضحة: سلة شراء تتحقق من المخزون تلقائياً، وبوابة مستقلة لكل بائع لمنتجاته، وسيطرة مركزية كاملة للإدارة — جاهز للعمل على الويب وتطبيقات الهاتف.",
        rolesHeading: "كيف يعمل كل دور داخل المشروع بسلاسة",
        roles: [
          {
            role: "تجربة العميل",
            summary: "رحلة شراء واضحة وسريعة تشجع على تكرار الطلب.",
            points: [
              "تصفح وبحث وفلترة المنتجات حسب الأقسام بسهولة",
              "التحقق الفوري من توفر المخزون وخصمه تلقائياً عند تأكيد الطلب",
              "حفظ عناوين الشحن ومتابعة سجل الطلبات السابقة",
            ],
          },
          {
            role: "بوابة البائع",
            summary: "تحكم كامل بمنتجاته فقط دون تداخل مع غيره.",
            points: [
              "إضافة وتعديل وإدارة منتجاته الخاصة بكل سهولة",
              "عزل كامل للصلاحيات يمنع أي تعديل على منتجات بائعين آخرين",
              "متابعة الطلبات التي تحتوي على منتجاته فقط",
            ],
          },
          {
            role: "الإدارة المركزية",
            summary: "رؤية شاملة وسيطرة كاملة على النشاط التجاري.",
            points: [
              "إدارة الأقسام الرئيسية ومراجعة جميع المنتجات في المنصة",
              "الاطلاع على كل طلبات العملاء ومتابعة أدائها",
              "تحديث حالات تنفيذ وشحن الطلبات من مكان واحد",
            ],
          },
        ],
        techSummary:
          "تم بناؤه باستخدام Laravel 12 ومصادقة Sanctum وسياسات صلاحيات دقيقة (Policies + CheckRole Middleware)، مع واجهات Blade وواجهة REST API موثقة بالكامل مع ملف Postman وإعداد Docker واختبارات PHPUnit.",
        techTags: [
          "Laravel 12",
          "صلاحيات متعددة الأدوار",
          "REST API + واجهة ويب",
          "حماية المخزون",
          "Docker",
          "اختبارات PHPUnit",
        ],
      },
    },
    process: {
      eyebrow: "شراكة واضحة من اليوم الأول",
      heading: "خطوات عمل هادئة ومرتّبة تناسب وقتك كصاحب عمل",
      subheading:
        "لن تضطر لإدارة مبرمجين أو التخمين فيما يحدث — نتحرك بخطوات واضحة ومعاينات أسبوعية ملموسة.",
      steps: [
        {
          number: "٠١",
          title: "مراجعة مجانية لمدة ١٥ دقيقة",
          description:
            "نستعرض كيف تصل لعملائك وتستقبل طلباتك حالياً، ونحدد الخطوة الرقمية الأعلى عائداً على مشروعك.",
        },
        {
          number: "٠٢",
          title: "خطة واضحة ونطاق محدد",
          description:
            "تحصل على خطة بلغة بسيطة توضح المزايا والمدة والتكلفة المتفق عليها قبل بدء أي تنفيذ.",
        },
        {
          number: "٠٣",
          title: "تنفيذ سريع بمعاينات أسبوعية",
          description:
            "بمزيج من الهندسة المتقنة وأدوات الذكاء الاصطناعي الحديثة، تشاهد نسخة حيّة كل أسبوع وتبدي ملاحظاتك مبكراً.",
        },
        {
          number: "٠٤",
          title: "إطلاق، تدريب، ودعم للنمو",
          description:
            "نطلق النظام بسلاسة وندرّبك أنت وفريقك على استخدام لوحة التحكم بثقة، مع إمكانية التطوير المستمر مع نمو مبيعاتك.",
        },
      ],
      guaranteesHeading: "التزامات ثابتة في كل مشروع",
      guarantees: [
        {
          title: "بدون مصطلحات تقنية معقدة",
          description:
            "كل قرار يُشرح لك بوضوح من زاوية تجربة عميلك، والوقت الذي ستوفره، والأثر على المبيعات.",
        },
        {
          title: "مصمم لواقع السوق المحلي",
          description:
            "دعم أصلي للعربية (RTL)، وتجربة هاتف ممتازة، وإنستا باي، وفودافون كاش، وباي موب، وواتساب.",
        },
        {
          title: "ملكية كاملة ١٠٠٪ لنظامك",
          description:
            "الدومين، وبيانات عملائك، والكود المصدري ملك خالص لمشروعك دون أي قيود أو احتكار.",
        },
        {
          title: "مسؤولية مباشرة ١ إلى ١",
          description:
            "تتحدث مباشرة مع الشخص الذي يخطط ويبني نظامك — ردود سريعة وجودة ثابتة.",
        },
      ],
    },
    about: {
      eyebrow: "مع من ستعمل",
      heading: "تفكير إدارة وتطوير الأعمال أولاً — مدعوماً بتنفيذ برمجي متكامل.",
      paragraphs: [
        "أنا أحمد حمدي، خريج كلية التجارة (إدارة أعمال) وشريك مستقل لتطوير الأعمال والأنظمة الرقمية في مصر. تركيزي الأساسي هو إدارة الأعمال والتشغيل والنمو التجاري، وتُعد هندسة البرمجيات واحدة من أقوى أدواتي العملية لتنفيذ هذه الرؤية.",
        "هذا الجمع يفرق معك كصاحب عمل لأنك لا تبحث عن كود لذاته؛ ما يهمك هو تحويل المزيد من الزوار إلى عملاء فعليين، وحماية هامش الربح، ومنع أخطاء الطلبات، وتأكيد التحويلات بسهولة، واستعادة ساعات من يومك.",
        "بدلاً من نصائح نظرية فقط—أو قوالب هشّة تتعطل مع نمو طلباتك—أشخّص نقطة الاختناق الحقيقية في مشروعك وأبني لك المتجر أو لوحة التشغيل أو مسار الأتمتة المدعوم بالذكاء الاصطناعي الذي يحلّها عملياً.",
      ],
      principlesTitle: "لماذا يفضّل أصحاب الأعمال شريكاً يجمع بين إدارة الأعمال والتنفيذ التقني؟",
      principles: [
        "رؤية إدارية وتجارية واضحة مدعومة ببناء أنظمة برمجية قوية ومستقرة",
        "سرعة تنفيذ عالية تجمع بين الانضباط الهندسي وأحدث أدوات الذكاء الاصطناعي",
        "نصيحة أمينة دائماً — إذا كان هناك حل تشغيلي أبسط وأوفر لمشروعك سأخبرك به",
      ],
    },
    contact: {
      eyebrow: "ابدأ بوضوح",
      heading: "اطلب مراجعة مجانية لعملك",
      subheading:
        "أخبرني باختصار عن مشروعك وأهم تحدٍّ تواجهه الآن. ستجهّز هذه الأداة رسالة مرتّبة يمكنك إرسالها لي مباشرة — بدون أي التزام أو ضغط بيعي.",
      formTitle: "نموذج استشارة سريعة",
      formSubtitle:
        "يستغرق ٣٠ ثانية فقط — ويجهز لك رسالة منظمة للإرسال عبر واتساب أو البريد الإلكتروني.",
      businessTypeLabel: "١. ما طبيعة نشاطك التجاري؟",
      businessTypes: [
        "براند أونلاين / متجر إلكتروني",
        "نشاط خدمي / عيادة / استشارات",
        "محل تجاري / مطعم / تجزئة",
        "شركة نامية / نشاط آخر",
      ],
      goalLabel: "٢. ما هي أولويتك الأولى حالياً؟",
      goals: {
        ecommerce: "إطلاق أو تطوير متجر إلكتروني يدعم الدفع المحلي",
        operations: "استبدال متابعة واتساب والإكسل بلوحة تشغيل منظمة",
        websites: "بناء موقع احترافي أو صفحة هبوط تزيد المبيعات",
        growth: "مراجعة مسار العمل والظهور في البحث وتحليلات النمو",
      },
      nameLabel: "اسمك",
      namePlaceholder: "مثال: كريم محمود",
      businessNameLabel: "اسم المشروع أو البراند",
      businessNamePlaceholder: "مثال: استوديو القاهرة للهدايا",
      notesLabel: "ملاحظات سريعة أو رابط حساب إنستجرام / موقعك الحالي (اختياري)",
      notesPlaceholder: "أخبرني باختصار كيف تستقبل الطلبات أو العملاء حالياً...",
      previewLabel: "معاينة رسالتك الجاهزة للإرسال",
      sendWhatsapp: "أرسل عبر واتساب",
      sendEmail: "أرسل عبر البريد الإلكتروني",
      copyMessage: "نسخ الرسالة",
      copiedFeedback: "تم نسخ الرسالة!",
      whatsappSetupNote:
        "ملاحظة: يتفعّل زر الإرسال المباشر عبر واتساب تلقائياً بمجرد إضافة رقمك في ملف src/config/site-config.ts. الإرسال بالبريد ونسخ الرسالة يعملان فوراً.",
      directTitle: "تفضّل التواصل المباشر؟",
      directSubtitle:
        "تواصل معي عبر الوسيلة الأسهل لك — بالعربية أو الإنجليزية.",
      emailCardLabel: "البريد الإلكتروني",
      whatsappCardLabel: "واتساب",
      phoneCardLabel: "مكالمة هاتفية",
      whatsappPendingValue: "أضف رقمك في site-config.ts",
      linkedinCardLabel: "لينكدإن",
      githubCardLabel: "حساب GitHub",
      responseExpectation: "متوسط سرعة الرد: خلال ٢٤ ساعة.",
      nameRequiredHint: "أضف اسمك أعلاه لرسالة أكثر تخصيصاً (اختياري).",
    },
    footer: {
      tagline:
        "أساعد المشاريع النامية على تحويل الفوضى اليدوية إلى أنظمة رقمية هادئة وقابلة للتوسع.",
      rights: "جميع الحقوق محفوظة.",
    },
  },
};
