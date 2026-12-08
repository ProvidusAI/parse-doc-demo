// Words for /case-studies, /blogs and /pricing, in English and Arabic. English is providus.ai's copy (DocAI repo,
// apps/docai-landing-web: app/case-studies, components/BlogHero.tsx, data/pricing.ts); prices and features must stay
// what DocAI ships (see that pricing.ts's rules). Article bodies stay English on both sites; their titles, excerpts
// and labels are translated here.
import type { UiLang } from "@/lib/i18n";

export const CONTACT_EMAIL = "hello@providus.ai";
export const SIGNUP_URL = "https://platform.providus.ai";
/** The contact form on the ProvidusAI homepage, per language. */
export const CONTACT_FORM = { en: "/#contact", ar: "/ar#contact" };
export const DOCS_URL = "https://docs.providus.ai";

/** true = included, false = not included, string = shown as text */
export type Cell = boolean | string;

const en = {
  hub: {
    caseStudies: {
      label: "Case studies",
      title: ["What gets built", "on Providus DocAI"],
      lede: "Real applications on the Document Intelligence layer: the architecture, the evidence handling, and the lessons learned, written by the people who built them.",
      cta: "Read the case study",
      list: "Case studies",
      listH: ["Builders' guides,", "start to finish."],
      listSub: "Each study walks through one application built on DocAI, with its code.",
    },
    blogs: {
      label: "Blog",
      title: ["Writing from", "the ProvidusAI team"],
      lede: "Enterprise AI readiness, on-premise deployment, document intelligence and agentic systems: benchmarks, architecture and lessons from the people building them.",
      cta: "Read the articles",
      list: "Latest posts",
      listH: ["Benchmarks, architecture", "and lessons."],
      listSub: "Every figure in a post links to the data and scripts behind it.",
    },
    docs: "Explore docs",
    read: "Read",
  },
  article: {
    guideBy: "A builder's guide by",
    by: "By",
    code: "View the code",
    allCases: "All case studies",
    allBlogs: "All posts",
    englishOnly: "",
  },
  /** Arabic titles, excerpts and dates per article; English uses the article's own */
  articles: {} as Record<string, { title: string; excerpt: string; date: string; readTime: string; tags: string[] }>,
  pricing: {
    meta: { title: "DocAI pricing: 1¢ per page", description: "DocAI costs 1 cent per page to parse, extract, classify or redact documents. Pay as you go, or run it on-premise with an Enterprise plan." },
    hero: {
      eyebrow: "Pricing",
      title: "DocAI pricing",
      lead: "Start in our cloud at one cent a page. Move DocAI onto your own infrastructure when your documents have to stay there.",
      custom: "Need something custom? Email",
    },
    plans: [
      {
        id: "payg",
        name: "Pay as you go",
        price: "1¢",
        priceNote: "per page",
        summary: "$1 buys 100 credits. One credit covers one page through one operation.",
        features: [
          "Free credits when you sign up",
          "Need more? Email us and we raise your quota",
          "Parse, extract, classify and redact at the same rate",
          "PDF, Word, images, Excel and CSV",
          "Bounding-box citations back to the page",
          "Hosted API and web console",
        ],
        cta: { label: "Start parsing", href: SIGNUP_URL },
        featured: true,
      },
      {
        id: "enterprise",
        name: "Enterprise",
        price: "Custom",
        priceNote: "pricing",
        summary: "For teams that need their own deployment, their own workflows, or both.",
        features: [
          "Everything in Pay as you go",
          "On-premise or private cloud deployment",
          "Custom workflows built around your documents",
          "Document Harness",
          "Licensing for your own infrastructure",
        ],
        cta: { label: "Contact us", href: CONTACT_FORM.en },
        featured: false,
      },
    ],
    examples: {
      eyebrow: "What it costs",
      rows: [
        ["100 pages parsed", "$1"],
        ["1,000 pages parsed", "$10"],
        ["1,000 pages parsed, then extracted", "$20"],
        ["10,000 pages parsed", "$100"],
      ] as [string, string][],
      note: "Each operation on a page counts once. Parse a page and extract from it, and that page costs two credits.",
    },
    compare: "Compare plans",
    compareH: ["Compare plans", "side by side."],
    compareSub: "What each plan includes.",
    feature: "Feature",
    included: "Included",
    notIncluded: "Not included",
    comparison: [
      {
        title: "Core and usage",
        rows: [
          ["Price per page, per operation", "1¢", "Custom"],
          ["Free credits to start", true, "On request"],
          ["More credits", "By email", "Custom"],
          ["PDF, Word, images, Excel and CSV", true, true],
          ["Extraction into your own JSON schema", true, true],
          ["Classify, split and redact", true, true],
          ["Bounding-box citations on extracted fields", true, true],
          ["Knowledge bases and Deep Search", true, true],
        ] as [string, Cell, Cell][],
      },
      {
        title: "Team and support",
        rows: [
          ["Team roles and per-knowledge-base access", true, true],
          ["Scoped API keys", true, true],
          ["Custom workflows", false, true],
          ["Document Harness", false, true],
          ["Your own brand on the app", false, true],
        ] as [string, Cell, Cell][],
      },
      {
        title: "Security and deployment",
        rows: [
          ["Hosted cloud", true, true],
          ["On-premise on macOS, Linux or Windows", false, true],
          ["Private cloud you control", false, true],
          ["Models run locally, documents stay on your hardware", false, true],
          ["Licensing", false, true],
        ] as [string, Cell, Cell][],
      },
    ],
    questionsH: "Questions",
    questionsTitle: ["Common questions", "about pricing."],
    questionsSub: "About credits, files and running DocAI yourself.",
    questions: [
      ["What does a credit buy?", "One page through one operation. Parsing a 12-page contract uses 12 credits. Extracting fields from it afterwards uses 12 more."],
      ["Is there a monthly fee?", "No. You start with free credits, and each page you process uses them. When you need more, email us and we raise your quota."],
      ["How do I get more credits?", `Email ${CONTACT_EMAIL} with your account email and roughly how many pages you expect. We review it and raise your quota.`],
      ["Which files can I send?", "PDFs, Word documents, images, Excel workbooks and CSV files. Scanned pages and photos go through OCR."],
      ["Can DocAI run on our own servers?", "Yes, under an Enterprise agreement. It runs on-premise on macOS, Linux or Windows, or in a private cloud you control. On-premise, every model runs locally, so no document leaves your machines."],
    ] as [string, string][],
    links: {
      title: "Keep reading",
      items: [
        ["What each module does", ""],   // no address yet: the team will pick where it goes
        ["API reference", DOCS_URL],
        ["Case studies", "/case-studies"],
      ] as [string, string][],
    },
  },
};

export type LandingCopy = typeof en;

const ar: LandingCopy = {
  hub: {
    caseStudies: {
      label: "دراسات الحالة",
      title: ["ما يُبنى", "على Providus DocAI"],
      lede: "تطبيقات حقيقية على طبقة ذكاء المستندات: البنية، وطريقة التعامل مع الأدلة، والدروس المستفادة، بأقلام من بنوها.",
      cta: "اقرأ دراسة الحالة",
      list: "دراسات الحالة",
      listH: ["أدلة البُناة،", "من البداية إلى النهاية."],
      listSub: "كل دراسة تشرح تطبيقًا واحدًا بُني على DocAI، ومعه الكود.",
    },
    blogs: {
      label: "المدونة",
      title: ["كتابات من", "فريق ProvidusAI"],
      lede: "جاهزية الذكاء الاصطناعي في المؤسسات، والنشر الداخلي، وذكاء المستندات، والأنظمة الوكيلة: معايير وبُنى ودروس من الذين يبنونها.",
      cta: "اقرأ المقالات",
      list: "أحدث المقالات",
      listH: ["معايير وبُنى", "ودروس."],
      listSub: "كل رقم في المقالة مرتبط بالبيانات والسكربتات التي تقف وراءه.",
    },
    docs: "استكشف الوثائق",
    read: "اقرأ",
  },
  article: {
    guideBy: "دليل من إعداد",
    by: "بقلم",
    code: "اطّلع على الكود",
    allCases: "كل دراسات الحالة",
    allBlogs: "كل المقالات",
    englishOnly: "نص هذه المقالة متوفر بالإنجليزية فقط.",
  },
  articles: {
    reconai: {
      title: "كيف قلّص ReconAI مطابقة مستندات المشتريات من ساعات إلى دقائق",
      excerpt: "يطابق ReconAI أوامر الشراء وإيصالات الاستلام والفواتير في مرور واحد على Providus DocAI: ثماني فئات للنتائج، وأدلة على مستوى السطر في ملف PDF الأصلي، ورسائل للموردين من استدعاء النموذج نفسه.",
      date: "25 أغسطس 2026",
      readTime: "12 دقيقة قراءة",
      tags: ["ذكاء المستندات", "المطابقة"],
    },
    "docvqa-benchmark-document-parsing": {
      title: "نتائج معيار DocVQA لتحليل المستندات في Providus DocAI",
      excerpt: "قيّمنا Providus DocAI على مجموعة التحقق في DocVQA مع فارق مهم: نموذج الإجابة عن الأسئلة لا يرى صورة الصفحة أبدًا، بل النص والتخطيط اللذين استخرجهما DocAI فقط. ANLS الرسمي 0.9066، والتطابق التام بعد التوحيد 88.3%، والتطابق التام أو القريب 93.1% على كل الأسئلة الـ 5,349، وكل رقم قابل لإعادة الحساب من ملف تنبؤات منشور.",
      date: "15 سبتمبر 2026",
      readTime: "8 دقائق قراءة",
      tags: ["ذكاء المستندات", "معايير الأداء"],
    },
  },
  pricing: {
    meta: { title: "أسعار DocAI: سنت واحد للصفحة", description: "يكلّف DocAI سنتًا واحدًا للصفحة لتحليل المستندات أو الاستخراج منها أو تصنيفها أو تنقيحها. ادفع حسب الاستخدام، أو شغّله داخليًا بخطة المؤسسات." },
    hero: {
      eyebrow: "الأسعار",
      title: "أسعار DocAI",
      lead: "ابدأ في سحابتنا بسنت واحد للصفحة. وانقل DocAI إلى بنيتك التحتية الخاصة حين يجب أن تبقى مستنداتك فيها.",
      custom: "تحتاج إلى شيء مخصّص؟ راسلنا على",
    },
    plans: [
      {
        id: "payg",
        name: "الدفع حسب الاستخدام",
        price: "1¢",
        priceNote: "لكل صفحة",
        summary: "دولار واحد ($1) يشتري 100 رصيد. والرصيد الواحد يغطي صفحة واحدة في عملية واحدة.",
        features: [
          "أرصدة مجانية عند التسجيل",
          "تحتاج إلى المزيد؟ راسلنا ونرفع حصتك",
          "التحليل والاستخراج والتصنيف والتنقيح بالسعر نفسه",
          "PDF وWord والصور وExcel وCSV",
          "استشهادات بإطارات تحدّد موضعها في الصفحة",
          "واجهة API مستضافة ولوحة تحكم على الويب",
        ],
        cta: { label: "ابدأ التحليل", href: SIGNUP_URL },
        featured: true,
      },
      {
        id: "enterprise",
        name: "المؤسسات",
        price: "مخصّص",
        priceNote: "حسب الاتفاق",
        summary: "للفرق التي تحتاج إلى نشر خاص بها، أو سير عمل خاص بها، أو كليهما.",
        features: [
          "كل ما في خطة الدفع حسب الاستخدام",
          "نشر داخلي أو في سحابة خاصة",
          "سير عمل مخصّص مبني حول مستنداتك",
          "Document Harness",
          "ترخيص لبنيتك التحتية الخاصة",
        ],
        cta: { label: "تواصل معنا", href: CONTACT_FORM.ar },
        featured: false,
      },
    ],
    examples: {
      eyebrow: "كم يكلّف",
      rows: [
        ["تحليل 100 صفحة", "$1"],
        ["تحليل 1,000 صفحة", "$10"],
        ["تحليل 1,000 صفحة ثم الاستخراج منها", "$20"],
        ["تحليل 10,000 صفحة", "$100"],
      ],
      note: "كل عملية على الصفحة تُحسب مرة واحدة. إذا حلّلت صفحة ثم استخرجت منها، تكلّف الصفحة رصيدين.",
    },
    compare: "قارن الخطط",
    compareH: ["قارن الخطط", "جنبًا إلى جنب."],
    compareSub: "ما تتضمنه كل خطة.",
    feature: "الميزة",
    included: "مضمّن",
    notIncluded: "غير مضمّن",
    comparison: [
      {
        title: "الأساس والاستخدام",
        rows: [
          ["السعر لكل صفحة، لكل عملية", "1¢", "مخصّص"],
          ["أرصدة مجانية للبدء", true, "عند الطلب"],
          ["مزيد من الأرصدة", "عبر البريد", "مخصّص"],
          ["PDF وWord والصور وExcel وCSV", true, true],
          ["الاستخراج إلى مخطط JSON خاص بك", true, true],
          ["التصنيف والتقسيم والتنقيح", true, true],
          ["استشهادات بإطارات على الحقول المستخرجة", true, true],
          ["قواعد المعرفة وDeep Search", true, true],
        ],
      },
      {
        title: "الفريق والدعم",
        rows: [
          ["أدوار الفريق وصلاحيات لكل قاعدة معرفة", true, true],
          ["مفاتيح API محدّدة النطاق", true, true],
          ["سير عمل مخصّص", false, true],
          ["Document Harness", false, true],
          ["علامتك التجارية على التطبيق", false, true],
        ],
      },
      {
        title: "الأمان والنشر",
        rows: [
          ["سحابة مستضافة", true, true],
          ["نشر داخلي على macOS أو Linux أو Windows", false, true],
          ["سحابة خاصة تتحكم بها", false, true],
          ["النماذج تعمل محليًا، والمستندات تبقى على أجهزتك", false, true],
          ["الترخيص", false, true],
        ],
      },
    ],
    questionsH: "أسئلة",
    questionsTitle: ["أسئلة شائعة", "عن الأسعار."],
    questionsSub: "عن الأرصدة والملفات وتشغيل DocAI بنفسك.",
    questions: [
      ["ماذا يشتري الرصيد؟", "صفحة واحدة في عملية واحدة. تحليل عقد من 12 صفحة يستهلك 12 رصيدًا. واستخراج الحقول منه بعد ذلك يستهلك 12 أخرى."],
      ["هل هناك رسوم شهرية؟", "لا. تبدأ بأرصدة مجانية، وكل صفحة تعالجها تستهلك منها. وحين تحتاج إلى المزيد، راسلنا ونرفع حصتك."],
      ["كيف أحصل على مزيد من الأرصدة؟", `راسل ${CONTACT_EMAIL} ببريد حسابك وعدد الصفحات التقريبي الذي تتوقعه. نراجع الطلب ونرفع حصتك.`],
      ["ما الملفات التي يمكنني إرسالها؟", "ملفات PDF ومستندات Word والصور ومصنّفات Excel وملفات CSV. والصفحات الممسوحة والصور تمر عبر التعرّف الضوئي على النص (OCR)."],
      ["هل يمكن تشغيل DocAI على خوادمنا؟", "نعم، بموجب اتفاقية مؤسسات. يعمل داخليًا على macOS أو Linux أو Windows، أو في سحابة خاصة تتحكم بها. وفي النشر الداخلي تعمل كل النماذج محليًا، فلا يغادر أي مستند أجهزتك."],
    ],
    links: {
      title: "تابع القراءة",
      items: [
        ["ما تفعله كل وحدة", ""],   // no address yet: the team will pick where it goes
        ["مرجع API", DOCS_URL],
        ["دراسات الحالة", "/case-studies"],
      ],
    },
  },
};

export const LANDING: Record<UiLang, LandingCopy> = { en, ar };
