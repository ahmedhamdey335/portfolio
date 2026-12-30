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
      title: "Ahmed Hamdey — Digital Growth & E-Commerce Partner",
      description:
        "Business Administration graduate & full-stack systems partner helping online brands plug revenue leaks, cut COD returns, automate operations, and scale without manual chaos.",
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
      eyebrow: "Digital Growth & E-Commerce Partner",
      headline: "Turn your growing business into a system that ",
      headlineAccent: "protects margins & scales smoothly.",
      subheadline:
        "Combining a Business Administration background with full-stack execution, I help online brands and growing businesses recover lost sales, reduce costly order returns, and replace manual chaos with connected, reliable systems.",
      primaryCta: "Get a Free Business Audit",
      secondaryCta: "See Real Case Studies",
      cardRoleLabel: "Business Admin Graduate · Systems Partner",
      cardHeading: "Built for real ROI, margins, and smooth daily operations.",
      cardSummary:
        "One dedicated partner from diagnosis to launch — uniting commercial fundamentals (unit economics, conversion, cashflow) with fast, AI-accelerated engineering.",
      highlights: [
        {
          label: "Business + Engineering Mindset",
          value: "B.Sc. Business Admin — ROI & Margins First",
        },
        {
          label: "Revenue Protection",
          value: "Recover Lost Carts & Cut Costly COD Returns",
        },
        {
          label: "Connected Operations",
          value: "Store ↔ Shipping ↔ WhatsApp ↔ Live Dashboard",
        },
        {
          label: "Fast Fixed-Scope Delivery",
          value: "Focused Sprints in Days, Full Systems in Weeks",
        },
      ],
      trustStrip: [
        "Commercial ROI-first thinking",
        "100% system & data ownership",
        "Fixed-scope delivery with weekly previews",
        "Direct 1-on-1 partner — zero agency layers",
      ],
    },
    beforeAfter: {
      eyebrow: "The Business Shift",
      heading: "What changes when you plug operational leaks with a real system",
      subheading:
        "Profitable brands rarely stall because of a bad product — they stall when manual follow-up, unconfirmed orders, and disconnected tools silently drain margins.",
      beforeTab: "Before: Revenue Leaks",
      afterTab: "After: Connected System",
      beforeBadge: "Where margins leak",
      afterBadge: "Built to scale",
      beforeItems: [
        {
          title: "Manual quoting & slow responses",
          detail:
            "Losing ready-to-buy customers who wait hours in DMs for custom prices, stock checks, or order confirmations.",
        },
        {
          title: "High COD returns & abandoned carts",
          detail:
            "Paying for ads and shipping on unconfirmed Cash-on-Delivery orders while warm shoppers drop off at checkout without follow-up.",
        },
        {
          title: "Disconnected tools & fulfillment mistakes",
          detail:
            "Copying orders between chats, spreadsheets, and couriers — causing missed customization notes, overselling, and late deliveries.",
        },
        {
          title: "Flying blind on margins & ad ROI",
          detail:
            "Running campaigns without accurate conversion tracking or clear visibility into which products and channels actually drive profit.",
        },
      ],
      afterItems: [
        {
          title: "Self-serve buying & instant quoting",
          detail:
            "Customers configure options, see accurate server-verified pricing, and complete orders 24/7 without waiting on your team.",
        },
        {
          title: "Automated confirmations & cart recovery",
          detail:
            "Smart order-confirmation and abandoned-cart workflows cut avoidable returns and turn existing ad traffic into delivered revenue.",
        },
        {
          title: "One calm, connected operations hub",
          detail:
            "Orders, inventory, shipping handoffs, and quality checks stay synchronized in one dashboard with zero lost details.",
        },
        {
          title: "Clear visibility into profit & funnels",
          detail:
            "Clean tracking pixels, conversion analytics, and executive KPI reports so every growth decision is backed by real numbers.",
        },
      ],
    },
    services: {
      eyebrow: "How I Help Businesses Grow",
      heading: "Four commercial ways we upgrade your revenue and operations",
      subheading:
        "Every engagement starts by diagnosing your biggest margin or time bottleneck — then delivering the cleanest, highest-ROI upgrade.",
      bestForLabel: "Best for",
      pillars: [
        {
          id: "ecommerce",
          eyebrow: "01 · Revenue Engine",
          title: "Custom Online Stores & Conversion Upgrades",
          summary:
            "Launch a tailored storefront or upgrade a leaky checkout so your paid ads and social traffic convert into completed, profitable orders.",
          outcomes: [
            "Custom product configurators, automated quoting, and frictionless mobile checkout",
            "End-to-end checkout reliability with server-verified pricing, deposits & clean refunds",
            "Complete commerce foundation built for how your customers actually buy",
          ],
          bestFor: "D2C brands, made-to-order shops, retail & growing e-commerce stores",
          ctaLabel: "Upgrade My Store & Checkout",
        },
        {
          id: "operations",
          eyebrow: "02 · Connected Operations",
          title: "Operations Dashboards & Workflow Automation",
          summary:
            "Connect your store, shipping providers, inventory, and WhatsApp order workflows into one organized system that saves hours every week.",
          outcomes: [
            "Automated COD order confirmations, status updates & abandoned-cart recovery",
            "Store ↔ shipping APIs (Bosta, Aramex, etc.) ↔ CRM/Sheets synchronization",
            "Private admin dashboards for queues, staff permissions, QC & executive KPIs",
          ],
          bestFor: "Growing brands losing margins to manual tracking, returns, or fulfillment errors",
          ctaLabel: "Automate My Operations",
        },
        {
          id: "websites",
          eyebrow: "03 · Production Rescue & Web Presence",
          title: "Store Rescue, Performance & High-Converting Sites",
          summary:
            "Fix slow, buggy, or half-finished stores and AI prototypes — or build a fast, authoritative brand site engineered to capture serious leads.",
          outcomes: [
            "Auditing, securing, and hardening fragile stores or unfinished prototypes for real traffic",
            "Mobile speed and UX overhauls that stop paid visitors from bouncing",
            "Credible, conversion-focused websites and landing pages built for lead generation",
          ],
          bestFor: "Founders with broken/slow sites, agencies, service businesses & clinics",
          ctaLabel: "Fix or Upgrade My Site",
        },
        {
          id: "growth",
          eyebrow: "04 · Commercial Growth",
          title: "Business Audits, Analytics & Growth Retainers",
          summary:
            "Combine Business Administration fundamentals with technical analytics to uncover where your funnel leaks money and keep improving every month.",
          outcomes: [
            "Value-first store & workflow audit highlighting the top revenue leaks to fix first",
            "Accurate Meta Pixel, GA4, conversion tracking & technical SEO foundations",
            "Ongoing monthly optimization, monitoring & priority automation upgrades",
          ],
          bestFor: "Store owners & marketing agencies scaling ad spend who need a reliable tech partner",
          ctaLabel: "Request a Growth Audit",
        },
      ],
    },
    caseStudies: {
      eyebrow: "Real Systems Built",
      heading: "Proof in practice, not promises",
      subheading:
        "No fabricated revenue claims or fake reviews — explore real production-grade systems engineered to run actual business operations.",
      liveDemoLabel: "Explore Live Storefront",
      sourceCodeLabel: "View Repository",
      underTheHoodLabel: "Under the hood (for technical reviewers)",
      giftopia: {
        badge: "Real Client System · Made-to-Order Commerce & Workshop Ops",
        title: "Giftopia — Custom Keepsake Studio & Workshop Platform",
        subtitle:
          "A real-client made-to-order resin brand platform combining a self-serve Customer Design Studio with a complete internal workshop management system.",
        challengeLabel: "The business problem",
        challenge:
          "Custom handmade brands lose hours every day to manual quoting, incompatible customer requests, scattered transfer confirmations, proof revisions in chat, and paper-based workshop tracking that causes costly mistakes.",
        outcomeLabel: "The system delivered",
        outcome:
          "One unified commerce and operations platform: customers customize pieces and get instant server-verified quotes, complete checkout smoothly, approve personalization proofs before crafting, and track delivery — while staff run production, quality control, and KPI reporting from one dashboard.",
        customerTab: "Customer Buying Journey",
        staffTab: "Workshop Staff Dashboard",
        customerFlow: [
          {
            title: "6-Step Custom Design Studio",
            detail:
              "Customers choose base item, mold, mood, colors, inserts, and custom text — with built-in compatibility rules so invalid combinations never reach checkout.",
          },
          {
            title: "Instant Server-Verified Quotes",
            detail:
              "Accurate pricing is calculated automatically on the server with time-limited quotes and saved resumable drafts — eliminating manual pricing errors.",
          },
          {
            title: "Frictionless Checkout & Payment Verification",
            detail:
              "Supports the complete buyer flow from online gateway checkout to verified manual transfer receipts, tied directly to the order record.",
          },
          {
            title: "Pre-Production Proof Approval & Claims",
            detail:
              "Customers approve (or request edits on) their personalization preview before production starts, reducing costly remakes and disputes.",
          },
        ],
        staffFlow: [
          {
            title: "Structured Payment & Order Release Desk",
            detail:
              "Staff verify transfer references and payment status in one click before orders enter the active workshop queue.",
          },
          {
            title: "Production Queue, Capacity & QC Checklists",
            detail:
              "Manage daily capacity with blackout dates, print workshop sheets, follow step-by-step checklists, and attach quality-control photos before shipping.",
          },
          {
            title: "Proof Revision & Refund Resolution",
            detail:
              "Upload revised customer proofs and review evidence-backed refund claims inside a single auditable workflow.",
          },
          {
            title: "Live Catalog Control & Executive KPIs",
            detail:
              "Toggle material availability in real time and monitor admin-only KPI, funnel, and variance reports to protect margins.",
          },
        ],
        galleryCaption: "Actual catalog visuals from the live Giftopia client storefront",
        galleryAlts: [
          "Giftopia handmade resin necklace keepsake",
          "Giftopia custom pearl resin tray",
          "Giftopia ocean-themed custom resin notebook",
          "Giftopia black and gold personalized keychain",
        ],
        techSummary:
          "Production dual-app architecture: Next.js 16 (App Router, React 19, TypeScript, Tailwind CSS v4) storefront & /admin panel backed by a Laravel 11 JSON API, Sanctum role auth, MySQL 8, queue worker & scheduler, signed payment webhooks, automated PHPUnit + Vitest suites, and Docker Compose + Caddy HTTPS VPS deployment.",
        techTags: [
          "Real Client System",
          "Next.js 16 + Laravel 11",
          "MySQL 8",
          "Signed Webhooks",
          "Docker + Caddy TLS",
          "Automated Tests",
        ],
      },
      ecommerce: {
        badge: "Case Study · Multi-Role Retail & Seller Platform",
        title: "Multi-Role E-Commerce Platform",
        subtitle:
          "A structured commerce system separating Customer shopping, Seller inventory management, and Admin oversight with strict stock and permission protection.",
        challengeLabel: "The business problem",
        challenge:
          "When retail stores expand their team or onboard multiple sellers, sharing one flat admin account leads to accidental catalog edits, oversold stock, and chaotic fulfillment.",
        outcomeLabel: "The system delivered",
        outcome:
          "A clean three-role commerce engine with stock-validated checkout, saved shipping addresses, seller-isolated catalogs, and centralized admin order governance — ready for both web storefronts and mobile app APIs.",
        rolesHeading: "How each business role operates cleanly",
        roles: [
          {
            role: "Customer Experience",
            summary: "Smooth, reliable path from discovery to repeat orders.",
            points: [
              "Search, filter, and browse categorized catalogs",
              "Real-time stock-checked cart with automatic stock deduction at checkout",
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
      heading: "A calm, structured process built for busy owners",
      subheading:
        "No managing developers or guessing what's happening — start with a free diagnosis and move in clear fixed-scope milestones.",
      steps: [
        {
          number: "01",
          title: "Free Value-First Audit",
          description:
            "Share your store or workflow and get a crisp breakdown of the #1 leak costing you orders or hours — before spending anything.",
        },
        {
          number: "02",
          title: "Clear 1-Page Scope",
          description:
            "You receive a plain-language plan with exact deliverables, timeline, and fixed investment before work begins.",
        },
        {
          number: "03",
          title: "Fast Fixed-Scope Build",
          description:
            "Whether a 2–4 day quick-win sprint or a 1–3 week full system, you review working live previews continuously with zero surprises.",
        },
        {
          number: "04",
          title: "Launch, Handover & Growth",
          description:
            "We launch cleanly, train your team with clear handover guides, and stay available for ongoing conversion and automation upgrades.",
        },
      ],
      guaranteesHeading: "What you can always count on",
      guarantees: [
        {
          title: "Business-Admin ROI mindset",
          description:
            "Every recommendation is weighed against margins, conversion impact, and time saved — never unnecessary complexity.",
        },
        {
          title: "Zero confusing tech jargon",
          description:
            "Clear communication focused on customer experience, revenue protection, and measurable operational results.",
        },
        {
          title: "You own 100% of your system",
          description:
            "Your domain, customer data, and source code belong completely to your business — no lock-in traps.",
        },
        {
          title: "Direct 1-on-1 accountability",
          description:
            "You work directly with the person diagnosing and engineering your system — fast answers and consistent quality.",
        },
      ],
    },
    about: {
      eyebrow: "Who You're Working With",
      heading: "Business Administration thinking paired with production-grade execution.",
      paragraphs: [
        "I'm Ahmed Hamdey — a Faculty of Commerce (Business Administration) graduate and independent e-commerce systems partner based in Egypt. Most developers don't think about margins, COD return costs, or cashflow, and most business consultants can't build reliable software.",
        "I bridge both sides. That means before writing code, I look at where your business is actually losing money or wasting hours — whether it's a leaky mobile checkout, unconfirmed orders, disconnected shipping, or manual quoting.",
        "By combining strong system architecture with disciplined, AI-accelerated execution, I help brands and marketing agencies fix bottlenecks in days and launch complete systems in weeks — without agency bloat.",
      ],
      principlesTitle: "Why clients choose a business-minded technical partner",
      principles: [
        "Grounded in real unit economics, conversion funnels, and SME operations",
        "Problem-first and tool-fluid — I build what fits your business, not a rigid template",
        "Honest advice — if a 3-day fix solves your bottleneck, I won't sell you a 3-month rebuild",
      ],
    },
    contact: {
      eyebrow: "Start With Clarity",
      heading: "Request your Free Business Audit",
      subheading:
        "Tell me briefly about your store or biggest bottleneck. I'll review it and share a concise breakdown of the highest-impact fix — zero pressure, zero sales pitch.",
      formTitle: "Guided Business Inquiry",
      formSubtitle:
        "Takes 30 seconds — generates a structured summary ready to send directly.",
      businessTypeLabel: "1. What kind of business do you run?",
      businessTypes: [
        "Online Brand / E-Commerce Store",
        "Marketing / Media-Buying Agency",
        "Service Business / Clinic / Local Shop",
        "Growing Company / Other",
      ],
      goalLabel: "2. What is your #1 priority right now?",
      goals: {
        ecommerce: "Launch a custom store or fix checkout & conversion leaks",
        operations: "Cut COD returns, automate WhatsApp/shipping & organize ops",
        websites: "Rescue a slow/broken store or build a high-converting site",
        growth: "Audit my funnel, tracking pixels & business workflow",
      },
      nameLabel: "Your Name",
      namePlaceholder: "e.g., Karim Mahmoud",
      businessNameLabel: "Business / Brand Name",
      businessNamePlaceholder: "e.g., Cairo Craft Studio",
      notesLabel: "Store link, Instagram handle, or short note (optional)",
      notesPlaceholder:
        "Share your store URL or what is currently slowing down orders and operations...",
      previewLabel: "Your ready-to-send message preview",
      sendWhatsapp: "Send via WhatsApp",
      sendEmail: "Send via Email",
      copyMessage: "Copy Message",
      copiedFeedback: "Copied to clipboard!",
      whatsappSetupNote:
        "Tip: WhatsApp direct link activates automatically once your number is added in src/config/site-config.ts. Email and Copy Message work right now.",
      directTitle: "Prefer to reach out directly?",
      directSubtitle:
        "Message or call via whichever channel is easiest for you — quick async reviews available anytime.",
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
      tagline:
        "Helping growing businesses plug revenue leaks and turn manual chaos into calm, scalable systems.",
      rights: "All rights reserved.",
    },
  },

  ar: {
    meta: {
      title: "أحمد حمدي — شريك النمو الرقمي وتطوير أنظمة الأعمال",
      description:
        "خريج كلية التجارة (إدارة أعمال) وشريك بناء أنظمة التجارة الإلكترونية والأتمتة — أساعد المتاجر والمشاريع على سد تسرب المبيعات، تقليل مرتجعات الدفع عند الاستلام، وتنظيم التشغيل.",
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
      eyebrow: "شريك النمو الرقمي وتطوير أنظمة الأعمال",
      headline: "حوّل مشروعك المتنامي إلى نظام رقمي ",
      headlineAccent: "يحمي أرباحك ويسهّل التوسع.",
      subheadline:
        "بمزيج من خلفية إدارة الأعمال والتنفيذ التقني المتكامل، أساعد أصحاب المتاجر والمشاريع على استعادة المبيعات الضائعة، تقليل مرتجعات الطلبات، واستبدال الفوضى اليدوية بأنظمة مترابطة وموثوقة.",
      primaryCta: "اطلب مراجعة مجانية لعملك",
      secondaryCta: "استعرض نماذج الأعمال",
      cardRoleLabel: "خريج إدارة أعمال · شريك بناء الأنظمة",
      cardHeading: "حلول تُبنى على العائد والهامش الربحي وسلاسة التشغيل اليومي.",
      cardSummary:
        "شريك واحد معك من تشخيص المشكلة حتى الإطلاق — يجمع بين الفهم التجاري (الهوامش، التحويل، التدفق النقدي) وسرعة التنفيذ الهندسي المدعوم بالذكاء الاصطناعي.",
      highlights: [
        {
          label: "عقلية تجارية + تنفيذ تقني",
          value: "بكالوريوس إدارة أعمال — العائد والهامش أولاً",
        },
        {
          label: "حماية وزيادة المبيعات",
          value: "استعادة السلات المتروكة وتقليل مرتجعات COD",
        },
        {
          label: "تشغيل مترابط بدون فوضى",
          value: "المتجر ↔ الشحن ↔ واتساب ↔ لوحة تحكم واحدة",
        },
        {
          label: "تسليم سريع بنطاق واضح",
          value: "حلول سريعة خلال أيام وأنظمة كاملة في أسابيع",
        },
      ],
      trustStrip: [
        "تفكير تجاري يركز على العائد والربحية",
        "ملكية كاملة ١٠٠٪ لنظامك وبياناتك",
        "تنفيذ بنطاق ثابت ومعاينات حيّة مستمرة",
        "تواصل مباشر ١ إلى ١ بدون وسطاء",
      ],
    },
    beforeAfter: {
      eyebrow: "الفرق الحقيقي في أرباحك",
      heading: "ماذا يتغيّر عندما تسدّ تسرب التشغيل والمبيعات بنظام متكامل؟",
      subheading:
        "معظم المشاريع القوية لا تتوقف بسبب ضعف المنتج — بل لأن المتابعة اليدوية، والمرتجعات، وتشتّت الأدوات تستنزف الأرباح بصمت كل يوم.",
      beforeTab: "قبل: تسرب المبيعات والوقت",
      afterTab: "بعد: نظام مترابط للنمو",
      beforeBadge: "حيث تتسرب الأرباح",
      afterBadge: "مصمم للتوسع",
      beforeItems: [
        {
          title: "تسعير يدوي وردود متأخرة",
          detail:
            "خسارة عملاء جاهزين للشراء بسبب الانتظار الطويل على الخاص لمعرفة السعر أو التوفر أو تأكيد الطلب.",
        },
        {
          title: "مرتجعات COD مكلفة وسلات متروكة",
          detail:
            "دفع تكاليف إعلانات وشحن على طلبات غير مؤكدة، بينما يغادر عملاء مهتمون قبل إتمام الشراء بدون متابعة.",
        },
        {
          title: "أدوات منفصلة وأخطاء في التنفيذ",
          detail:
            "نسخ الطلبات يدوياً بين المحادثات والإكسل وشركات الشحن — مما يسبب ضياع ملاحظات العملاء أو بيع مخزون نفد.",
        },
        {
          title: "قرارات تسويقية بدون أرقام واضحة",
          detail:
            "صرف ميزانيات إعلانية دون تتبع دقيق للتحويلات أو رؤية واضحة لأكثر المنتجات ربحية.",
        },
      ],
      afterItems: [
        {
          title: "طلب ذاتي وتسعير فوري ٢٤/٧",
          detail:
            "يختار العميل تفاصيل طلبه ويحصل على سعر دقيق ومعتمد ويتمم الطلب في أي وقت دون انتظار رد.",
        },
        {
          title: "تأكيد تلقائي للطلبات واستعادة السلات",
          detail:
            "مسارات ذكية لتأكيد الطلبات ومتابعة السلات المتروكة تقلل المرتجعات وتحوّل زيارات الإعلانات لمبيعات فعلية.",
        },
        {
          title: "مركز تشغيل واحد مترابط",
          detail:
            "الطلبات، المخزون، الربط مع الشحن، وفحص الجودة تعمل بتناغم كامل في لوحة واحدة بدون ضياع تفاصيل.",
        },
        {
          title: "رؤية دقيقة للهوامش وعائد الإعلانات",
          detail:
            "تتبع دقيق للتحويلات وتقارير أداء واضحة تجعل كل قرار توسّع مبنياً على أرقام حقيقية.",
        },
      ],
    },
    services: {
      eyebrow: "كيف أساعد مشروعك على النمو",
      heading: "أربع مسارات تجارية لرفع المبيعات وتنظيم التشغيل",
      subheading:
        "نبدأ دائماً بتشخيص أكبر نقطة تستنزف أرباحك أو وقتك اليوم، ثم نبني الحل الأعلى عائداً بأقل تعقيد ممكن.",
      bestForLabel: "مثالي لـ",
      pillars: [
        {
          id: "ecommerce",
          eyebrow: "٠١ · محرك المبيعات",
          title: "المتاجر المخصصة ورفع معدل التحويل",
          summary:
            "إطلاق متجر مصمم لطبيعة منتجاتك أو معالجة نقاط التسرب في صفحة الدفع لتحويل زيارات إعلاناتك إلى طلبات مكتملة ومربحة.",
          outcomes: [
            "صفحات طلب وتخصيص ذكية وتسعير تلقائي وتجربة شراء سريعة على الهاتف",
            "مسار دفع واسترجاع موثوق ومعتمد يحمي المبيعات ويمنع أخطاء التسعير",
            "بنية متجر متكاملة تناسب طريقة شراء وتوصيل عملائك فعلياً",
          ],
          bestFor: "العلامات التجارية، منتجات الهاند ميد والتخصيص، والمتاجر الأونلاين النامية",
          ctaLabel: "طوّر متجرك ومعدل التحويل",
        },
        {
          id: "operations",
          eyebrow: "٠٢ · التشغيل والأتمتة",
          title: "لوحات التشغيل وأتمتة مسار الطلبات",
          summary:
            "اربط متجرك بشركات الشحن والمخزون وتأكيدات واتساب في نظام واحد منظم يقلل المرتجعات ويوفر ساعات كل أسبوع.",
          outcomes: [
            "أتمتة تأكيد طلبات الدفع عند الاستلام (COD)، تحديثات الحالة، واستعادة السلات المتروكة",
            "ربط المتجر بشركات الشحن (مثل Bosta و Aramex) وملفات المتابعة أو الـ CRM",
            "لوحات إدارة خاصة لطابور الإنتاج، صلاحيات الفريق، فحص الجودة، ومؤشرات الأداء",
          ],
          bestFor: "المشاريع التي تخسر هامش ربحها في المتابعة اليدوية أو المرتجعات وأخطاء التجهيز",
          ctaLabel: "أتمت ونظّم تشغيل مشروعك",
        },
        {
          id: "websites",
          eyebrow: "٠٣ · إنقاذ المتاجر والواجهات البيعية",
          title: "إنقاذ الأنظمة المتعثرة والمواقع عالية التحويل",
          summary:
            "إصلاح وتأمين المتاجر البطيئة أو غير المكتملة والنماذج المبنية بالذكاء الاصطناعي — أو بناء موقع احترافي يجلب عملاء جادين.",
          outcomes: [
            "فحص وإصلاح وتجهيز المتاجر والأنظمة المتعثرة لتعمل بثبات تحت ضغط الإعلانات",
            "تحسين السرعة وتجربة الهاتف لمنع خروج الزوار قبل الشراء أو التواصل",
            "بناء مواقع وصفحات هبوط مقنعة تحوّل الزوار إلى حجوزات وطلبات مباشرة",
          ],
          bestFor: "أصحاب المتاجر البطيئة أو غير المكتملة، وكالات التسويق، والشركات الخدمية",
          ctaLabel: "أصلح أو طوّر موقعك",
        },
        {
          id: "growth",
          eyebrow: "٠٤ · النمو التجاري والتحليلات",
          title: "مراجعات النمو، التتبع، والشراكة الشهرية",
          summary:
            "دمج مبادئ إدارة الأعمال مع التحليلات التقنية لاكتشاف مواضع تسرب المبيعات وتحسين الأداء بشكل مستمر كل شهر.",
          outcomes: [
            "مراجعة عملية للمتجر ومسار العمل تحدد أهم ٥ إصلاحات ذات أعلى عائد فوري",
            "ضبط دقيق لبيكسل ميتا وتحليلات جوجل وأساسيات الظهور في البحث (SEO)",
            "دعم شهري مستمر لمراقبة الأداء وتنفيذ تحسينات الأتمتة ورفع التحويل",
          ],
          bestFor: "أصحاب المتاجر ووكالات التسويق التي تدير حملات إعلانية وتحتاج شريكاً تقنياً يعتمد عليه",
          ctaLabel: "اطلب مراجعة نمو لمشروعك",
        },
      ],
    },
    caseStudies: {
      eyebrow: "أنظمة حقيقية تم بناؤها",
      heading: "أعمال واقعية تثبت القدرة على التنفيذ",
      subheading:
        "بدون أرقام وهمية أو آراء عملاء مختلقة — استكشف أنظمة إنتاجية حقيقية مبنية لتشغيل مشاريع تجارية فعلية.",
      liveDemoLabel: "تصفح المتجر المباشر",
      sourceCodeLabel: "استعراض الكود على GitHub",
      underTheHoodLabel: "التفاصيل التقنية (للمراجعين التقنيين)",
      giftopia: {
        badge: "نظام لعميل حقيقي · متجر طلبات مخصصة وتشغيل ورشة متكامل",
        title: "Giftopia — منصة الهدايا المخصصة وإدارة الورشة",
        subtitle:
          "نظام حقيقي تم بناؤه لبراند هدايا ريزن مصنوعة حسب الطلب، يجمع بين استوديو تصميم ذاتي للعميل ولوحة إدارة تشغيل شاملة للورشة.",
        challengeLabel: "التحدي التجاري",
        challenge:
          "مشاريع المنتجات المخصصة تفقد ساعات يومياً في التسعير اليدوي، وطلبات غير متوافقة، ومراجعة التحويلات وسط المحادثات، وتعديلات البروفات، ومتابعة الورشة ورقياً مما يرفع الأخطاء والمرتجعات.",
        outcomeLabel: "الحل الذي تم بناؤه",
        outcome:
          "منصة تجارة وتشغيل موحّدة: يصمم العميل قطعته ويحصل على سعر معتمد فوراً، ويتمم الدفع بمرونة، ويعتمد بروفة التخصيص قبل التصنيع، ويتابع الطلب — بينما يدير الفريق الإنتاج وفحص الجودة وتقارير الأداء من لوحة واحدة.",
        customerTab: "رحلة العميل في المتجر",
        staffTab: "لوحة تشغيل الورشة للفريق",
        customerFlow: [
          {
            title: "استوديو تصميم تفاعلي من ٦ خطوات",
            detail:
              "يختار العميل القطعة والقالب والألوان والإضافات والنص المخصص، مع قواعد توافق مدمجة تمنع أي اختيار غير متاح قبل الدفع.",
          },
          {
            title: "تسعير تلقائي فوري ومعتمد",
            detail:
              "يُحسب السعر بدقة على الخادم مع عروض أسعار محددة المدة وحفظ تلقائي للمسودة — مما يلغي أخطاء التسعير اليدوي.",
          },
          {
            title: "إتمام شراء سلس وتوثيق دفع منظم",
            detail:
              "يدعم دورة الشراء كاملة من بوابة الدفع الإلكتروني حتى التحويلات اليدوية الموثقة بالإيصال المرتبط مباشرة بسجل الطلب.",
          },
          {
            title: "اعتماد البروفة قبل التصنيع ومتابعة الطلب",
            detail:
              "يعتمد العميل بروفة التخصيص أو يطلب تعديلها قبل بدء العمل الفعلي، مما يقلل إعادة التصنيع والنزاعات.",
          },
        ],
        staffFlow: [
          {
            title: "مراجعة واعتماد المدفوعات بضغطة زر",
            detail:
              "يتحقق الفريق من الإيصالات وحالة الدفع بسرعة قبل تمرير الطلب تلقائياً إلى طابور تشغيل الورشة.",
          },
          {
            title: "طابور الإنتاج، الطاقة الاستيعابية، وفحص الجودة",
            detail:
              "إدارة أيام الإغلاق، وطباعة أوراق التشغيل، وقوائم فحص واضحة، وتوثيق صور الجودة (QC) قبل الشحن.",
          },
          {
            title: "إدارة تعديلات البروفات وطلبات الاسترجاع",
            detail:
              "رفع بروفات معدّلة ومراجعة طلبات الاسترجاع الموثقة بالصور ضمن مسار عمل واحد قابل للتتبع.",
          },
          {
            title: "تحكم لحظي بالخامات وتقارير الأداء",
            detail:
              "تحديث توفر الخامات فوراً ومتابعة تقارير مؤشرات الأداء ومراحل البيع المخصصة للإدارة لحماية الهوامش.",
          },
        ],
        galleryCaption: "صور حقيقية من كتالوج متجر Giftopia المباشر",
        galleryAlts: [
          "سلسلة ريزن مصنوعة يدوياً من متجر Giftopia",
          "صينية ريزن لؤلؤية مخصصة من Giftopia",
          "دفتر ملاحظات بتصميم البحر من Giftopia",
          "ميدالية مفاتيح بالأسود والذهبي مخصصة من Giftopia",
        ],
        techSummary:
          "معمارية إنتاجية متكاملة: واجهة متجر ولوحة تحكم بـ Next.js 16 (React 19 و TypeScript و Tailwind CSS v4) متصلة بواجهة برمجية Laravel 11 وقاعدة بيانات MySQL 8 وصلاحيات Sanctum وتأكيدات webhooks موقّعة، مع اختبارات آلية (PHPUnit و Vitest) وحزمة تشغيل Docker Compose و Caddy HTTPS.",
        techTags: [
          "نظام لعميل حقيقي",
          "Next.js 16 + Laravel 11",
          "MySQL 8",
          "Webhooks موقّعة",
          "Docker + Caddy TLS",
          "اختبارات آلية",
        ],
      },
      ecommerce: {
        badge: "نموذج أعمال · منصة تجارة إلكترونية متعددة الصلاحيات",
        title: "منصة التجارة الإلكترونية متعددة الأدوار",
        subtitle:
          "نظام بيع إلكتروني منظم يفصل بوضوح بين تجربة المشتري، وإدارة مخزون البائعين، وإشراف الإدارة المركزية مع حماية دقيقة للمخزون والصلاحيات.",
        challengeLabel: "التحدي التجاري",
        challenge:
          "عندما يكبر المتجر وينضم إليه أكثر من بائع أو موظف، يؤدي استخدام حساب إدارة واحد إلى تعديلات خاطئة، وبيع منتجات نفدت من المخزون، وفوضى في متابعة الطلبات.",
        outcomeLabel: "الحل الذي تم بناؤه",
        outcome:
          "محرك تجارة بثلاث صلاحيات معزولة: سلة شراء تتحقق من المخزون تلقائياً، وبوابة مستقلة لكل بائع لمنتجاته، وسيطرة مركزية كاملة للإدارة — جاهز للعمل على الويب وتطبيقات الهاتف.",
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
        "لن تضطر لإدارة مبرمجين أو التخمين فيما يحدث — نبدأ بتشخيص مجاني واضح ونتحرك بخطوات محددة.",
      steps: [
        {
          number: "٠١",
          title: "مراجعة مجانية عالية القيمة",
          description:
            "شاركني رابط متجرك أو طريقة عملك، وسأحدد لك أهم نقطة تسرب تكلّفك مبيعات أو وقتاً — قبل أن تدفع أي مبلغ.",
        },
        {
          number: "٠٢",
          title: "خطة واضحة من صفحة واحدة",
          description:
            "تحصل على نطاق عمل محدد بلغة بسيطة يوضح المخرجات والمدة والتكلفة الثابتة قبل بدء التنفيذ.",
        },
        {
          number: "٠٣",
          title: "تنفيذ سريع بنطاق ثابت",
          description:
            "سواء كان إصلاحاً سريعاً خلال ٢–٤ أيام أو بناء نظام متكامل خلال ١–٣ أسابيع، تتابع نسخاً حيّة أولاً بأول.",
        },
        {
          number: "٠٤",
          title: "إطلاق، تسليم، ودعم للنمو",
          description:
            "نطلق النظام بثبات مع تدريب واضح لفريقك، ونبقى متاحين لأي تحسينات مستمرة في التحويل والأتمتة.",
        },
      ],
      guaranteesHeading: "التزامات ثابتة في كل مشروع",
      guarantees: [
        {
          title: "عقلية إدارة أعمال تركز على العائد",
          description:
            "كل قرار يُقاس بأثره على هامش الربح ومعدل التحويل والوقت الموفَّر — بدون تعقيد غير ضروري.",
        },
        {
          title: "بدون مصطلحات تقنية معقدة",
          description:
            "تواصل واضح يركز على تجربة عميلك، وحماية المبيعات، والنتائج التشغيلية الملموسة.",
        },
        {
          title: "ملكية كاملة ١٠٠٪ لنظامك",
          description:
            "الدومين، وبيانات عملائك، والكود المصدري ملك خالص لمشروعك دون أي قيود أو احتكار.",
        },
        {
          title: "مسؤولية مباشرة ١ إلى ١",
          description:
            "تتحدث مباشرة مع الشخص الذي يشخّص ويبني نظامك — ردود سريعة وجودة ثابتة.",
        },
      ],
    },
    about: {
      eyebrow: "مع من ستعمل",
      heading: "فكر إدارة الأعمال مجتمعاً مع التنفيذ الهندسي المتقن.",
      paragraphs: [
        "أنا أحمد حمدي — خريج كلية التجارة (قسم إدارة الأعمال) وشريك مستقل لبناء أنظمة التجارة الإلكترونية والأتمتة في مصر. أغلب المبرمجين لا ينتبهون للهوامش وتكلفة مرتجعات الدفع عند الاستلام والتدفق النقدي، وأغلب مستشاري الأعمال لا يستطيعون بناء أنظمة برمجية قوية.",
        "أجمع بين الجانبين؛ لذلك قبل كتابة أي سطر كود، أنظر إلى الموضع الحقيقي الذي يخسر فيه مشروعك مبيعات أو يستهلك ساعات فريقك — سواء كان صفحة دفع معقدة، أو طلبات غير مؤكدة، أو ربط شحن مفقود، أو تسعير يدوي.",
        "وبدمج المعمارية الهندسية السليمة مع التنفيذ السريع المدعوم بالذكاء الاصطناعي، أساعد المتاجر ووكالات التسويق على حل الاختناقات خلال أيام وإطلاق أنظمة كاملة في أسابيع — بدون تكلفة أو بطء الوكالات التقليدية.",
      ],
      principlesTitle: "لماذا يفضّل أصحاب الأعمال شريكاً تقنياً بعقلية تجارية؟",
      principles: [
        "فهم حقيقي لاقتصاديات الوحدة، ومراحل البيع، وتشغيل المشاريع الصغيرة والمتوسطة",
        "تركيز على حل المشكلة لا التقيّد بأداة واحدة — أبني ما يناسب مشروعك فعلاً",
        "نصيحة أمينة دائماً — إذا كان إصلاح ٣ أيام يحل مشكلتك، لن أبيعك إعادة بناء لـ ٣ أشهر",
      ],
    },
    contact: {
      eyebrow: "ابدأ بوضوح",
      heading: "اطلب مراجعة مجانية لعملك",
      subheading:
        "أخبرني باختصار عن متجرك أو أكبر عقبة تواجهك الآن، وسأشاركك تشخيصاً عملياً لأهم خطوة ذات أعلى عائد — بدون أي التزام أو ضغط بيعي.",
      formTitle: "نموذج استشارة سريعة",
      formSubtitle:
        "يستغرق ٣٠ ثانية فقط — ويجهز لك ملخصاً منظماً للإرسال المباشر.",
      businessTypeLabel: "١. ما طبيعة نشاطك التجاري؟",
      businessTypes: [
        "براند أونلاين / متجر إلكتروني",
        "وكالة تسويق / Media Buying",
        "نشاط خدمي / عيادة / محل تجاري",
        "شركة نامية / نشاط آخر",
      ],
      goalLabel: "٢. ما هي أولويتك الأولى حالياً؟",
      goals: {
        ecommerce: "إطلاق متجر مخصص أو سد تسرب المبيعات في صفحة الدفع",
        operations: "تقليل مرتجعات COD، أتمتة واتساب والشحن، وتنظيم التشغيل",
        websites: "إنقاذ متجر بطيء/غير مكتمل أو بناء موقع عالي التحويل",
        growth: "مراجعة مسار البيع وضبط التتبع والبيكسل وتحسين الأداء",
      },
      nameLabel: "اسمك",
      namePlaceholder: "مثال: كريم محمود",
      businessNameLabel: "اسم المشروع أو البراند",
      businessNamePlaceholder: "مثال: استوديو القاهرة للهدايا",
      notesLabel: "رابط المتجر أو حساب إنستجرام أو ملاحظة سريعة (اختياري)",
      notesPlaceholder:
        "شاركني رابط متجرك أو ما الذي يبطّئ الطلبات والتشغيل حالياً...",
      previewLabel: "معاينة رسالتك الجاهزة للإرسال",
      sendWhatsapp: "أرسل عبر واتساب",
      sendEmail: "أرسل عبر البريد الإلكتروني",
      copyMessage: "نسخ الرسالة",
      copiedFeedback: "تم نسخ الرسالة!",
      whatsappSetupNote:
        "ملاحظة: يتفعّل زر الإرسال المباشر عبر واتساب تلقائياً بمجرد إضافة رقمك في ملف src/config/site-config.ts. الإرسال بالبريد ونسخ الرسالة يعملان فوراً.",
      directTitle: "تفضّل التواصل المباشر؟",
      directSubtitle:
        "راسلني أو اتصل عبر الوسيلة الأسهل لك — متاح أيضاً لمراجعات سريعة مكتوبة أو بفيديو قصير.",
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
        "أساعد المشاريع النامية على سد تسرب المبيعات وتحويل الفوضى اليدوية إلى أنظمة هادئة وقابلة للتوسع.",
      rights: "جميع الحقوق محفوظة.",
    },
  },
};
