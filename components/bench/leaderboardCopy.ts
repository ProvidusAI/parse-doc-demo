// The leaderboard's words, in English and Arabic, written for readers outside Providus: what the scores mean and
// what to keep in mind, without the run's internal detail (that stays in the scorer's report). The Arabic follows
// the English item for item, figures unchanged (leaderboardCopy.test.tsx checks every number).
import type { UiLang } from "@/lib/i18n";
import type { Breakdown, View } from "@/lib/leaderboard";

interface LbCopy {
  board: {
    viewsAria: string;
    views: Record<View, string>;
    rank: string;
    system: string;
    ci: string;
    tie: string;
    tieAria: string;
    sortBy: string;
    foot: string;
    pages: string;
    tableAria: string;
    caption: string;
  };
  page: {
    label: string;
    title: [string, string];
    lede: string;
    facts: [string, string, string];
    board: { label: string; h2: [string, string]; sub: string };
    breakdowns: { label: string; h2: [string, string]; sub: string; tabsAria: string };
    method: { label: string; h2: [string, string]; sub: string; columns: string; how: string };
    caveats: { label: string; h2: [string, string]; sub: string };
    full: string;
  };
  tabs: Record<Breakdown, string>;
  /** table headings in the report → this language (English: as the report has them) */
  head: Record<string, string>;
  /** the bracketed notes in system names */
  notes: Record<string, string>;
  tieNote: string;
  text: Record<Breakdown, string>;
  /** each board column (as the report names it) and what it measures */
  glossary: [string, string][];
  method: string[];
  caveats: string[];
}

const en: LbCopy = {
  board: {
    viewsAria: "Pages to rank on",
    views: { all: "All pages", ar: "Arabic", en: "English", "ar-en": "Arabic + English" },
    rank: "Rank",
    system: "System",
    ci: "95% confidence interval",
    tie: "≈ too close to call",
    tieAria: "Too close to call against the next row",
    sortBy: "Sort by {col}",
    foot: "Scores 0–100 · higher is better · CER and WER: lower is better",
    pages: "Every row scored on {pages} pages",
    tableAria: "Leaderboard table, scrolls horizontally",
    caption: "ProvidusBench v1 leaderboard",
  },
  page: {
    label: "ProvidusBench v1 · leaderboard",
    title: ["Parsers, ranked", "on real pages."],
    lede: "Seven document parsers, run on the same 947 real pages, with every answer checked by a person. Overall is the average of three scores: text read correctly, table structure kept, and numbers read exactly.",
    facts: ["real pages", "systems", "updated"],
    board: {
      label: "The board",
      h2: ["Seven parsers,", "ranked by overall score."],
      sub: "Pick a document language to rank on those pages only. Select a column heading to sort by it.",
    },
    breakdowns: {
      label: "Breakdowns",
      h2: ["Where each system", "gains and loses points."],
      sub: "The same seven systems by document category, by kind of page and by pages with or without tables. The best figure is marked.",
      tabsAria: "Breakdown",
    },
    method: {
      label: "Method",
      h2: ["How we", "test."],
      sub: "The same pages, settings and scoring rules for every system.",
      columns: "What the columns mean",
      how: "How the test works",
    },
    caveats: {
      label: "Caveats",
      h2: ["What the scores", "don't tell you."],
      sub: "Keep these in mind before quoting a figure.",
    },
    full: "See every breakdown",
  },
  tabs: {
    "By category: Overall": "By category",
    "PDF page vs photo or scan": "PDF vs photo or scan",
    "Pages with and without tables": "With and without tables",
  },
  head: {},
  notes: {},
  tieNote: "PaddleOCR-VL-1.6 and Qwen3-VL-8B Instruct are too close to call: the 1.9-point gap between them is within the margin of error.",
  text: {
    "By category: Overall": "Overall score in each of the 18 document categories. Pages is how many pages the category has; the best system in each row is marked.",
    "PDF page vs photo or scan": "Digital PDF pages against photos and scans, which are harder to read.",
    "Pages with and without tables": "Pages with at least one table against pages with none. Pages without tables have no table score, so they have no Overall.",
  },
  glossary: [
    ["Overall", "The average of text accuracy (100 − CER), TEDS and Numbers F1. The range beside it is the 95% confidence interval: how far the score could move on a different sample of pages."],
    ["CER", "Character error rate: the share of characters that are wrong, missing or extra. Lower is better."],
    ["WER", "Word error rate: the same, counted in words. Lower is better."],
    ["chrF", "How closely the text matches the answer key, character by character."],
    ["TEDS", "How closely each table's rows, columns and cells match the answer key."],
    ["Table words F1", "How many of the words inside tables were read correctly."],
    ["Numbers F1", "How many numbers, such as amounts, dates and IDs, were read exactly right."],
  ],
  method: [
    "**The pages**: 947 real pages in Arabic, English or both, across 18 categories such as finance, government and health. Photos and scans are included, not only clean PDFs.",
    "**The answer key**: a language model drafted each page's text, tables and numbers, then a person checked and corrected every page.",
    "**Same conditions**: every system read the same pages on the same machine, with the same settings and no randomness, using each model's own prompts.",
    "**One scorer**: every answer goes through the same clean-up, so formatting such as markdown, HTML or LaTeX doesn't count. Only the content does.",
    "**Fair to layout**: text read in a different order is put back in order before scoring, and right-to-left tables count either way round.",
    "**Every word counts**: headers, footers, page numbers and logo text included.",
  ],
  caveats: [
    "The answer key's table structure was drafted by a model and not checked by a person, so TEDS partly measures agreement with that draft. Table words F1 uses only checked words.",
    "DI-arabic ran in a compressed 8-bit version, and DocAI's picture step used a smaller model than in production, so production results may differ.",
    "MinerU ran without its own anti-repetition settings, and 19% of its answers hit the 4,096-token limit.",
    "DocAI's output is scored line by line and the other systems' region by region. Smaller pieces are a little easier to put in order, which helps DocAI's CER slightly.",
    "DocAI's picture and chart descriptions are not scored, because no other system produces them.",
  ],
};

const ar: LbCopy = {
  board: {
    viewsAria: "الصفحات التي يُرتَّب عليها",
    views: { all: "كل الصفحات", ar: "العربية", en: "الإنجليزية", "ar-en": "العربية + الإنجليزية" },
    rank: "المرتبة",
    system: "النظام",
    ci: "فاصل ثقة 95%",
    tie: "≈ متقاربان جدًا",
    tieAria: "متقارب جدًا مع الصف التالي",
    sortBy: "الترتيب حسب {col}",
    foot: "الدرجات من 0 إلى 100 · الأعلى أفضل · وفي CER وWER الأقل أفضل",
    pages: "كل صف قُيِّم على {pages} صفحة",
    tableAria: "جدول لوحة الصدارة، يُمرَّر أفقيًا",
    caption: "لوحة صدارة ProvidusBench v1",
  },
  page: {
    label: "ProvidusBench v1 · لوحة الصدارة",
    title: ["المحلّلات مرتّبةً", "على صفحات حقيقية."],
    lede: "سبعة محلّلات مستندات، شُغّلت على الصفحات الحقيقية نفسها وعددها 947، وراجع شخص كل إجابة مرجعية. الإجمالي هو متوسط ثلاث درجات: النص المقروء بشكل صحيح، وبنية الجداول المحفوظة، والأرقام المقروءة بدقة.",
    facts: ["صفحة حقيقية", "أنظمة", "آخر تحديث"],
    board: {
      label: "اللوحة",
      h2: ["سبعة محلّلات،", "مرتّبة حسب الدرجة الإجمالية."],
      sub: "اختر لغة المستند لترتيب الأنظمة على تلك الصفحات وحدها. اختر عنوان عمود للترتيب حسبه.",
    },
    breakdowns: {
      label: "التفاصيل",
      h2: ["أين يكسب كل نظام", "النقاط وأين يخسرها."],
      sub: "الأنظمة السبعة نفسها حسب فئة المستند، ونوع الصفحة، والصفحات التي فيها جداول أو ليس فيها. أفضل رقم مميَّز.",
      tabsAria: "التفصيل",
    },
    method: {
      label: "المنهجية",
      h2: ["كيف", "نختبر."],
      sub: "الصفحات والإعدادات وقواعد التقييم نفسها لكل الأنظمة.",
      columns: "ماذا تعني الأعمدة",
      how: "كيف يجري الاختبار",
    },
    caveats: {
      label: "التحفّظات",
      h2: ["ما لا تخبرك", "به الدرجات."],
      sub: "ضع هذه في الحسبان قبل الاستشهاد بأي رقم.",
    },
    full: "اطّلع على كل التفاصيل",
  },
  tabs: {
    "By category: Overall": "حسب الفئة",
    "PDF page vs photo or scan": "PDF أم صورة أو مسح",
    "Pages with and without tables": "مع الجداول وبدونها",
  },
  head: {
    Pages: "الصفحات",
    "Overall [95% CI]": "الإجمالي [فاصل ثقة 95%]",
    Overall: "الإجمالي",
    "Table words F1": "F1 لكلمات الجداول",
    "Numbers F1": "F1 للأرقام",
    Category: "الفئة",
    "PDF: Pages": "PDF: الصفحات",
    "Photo or scan: Pages": "صورة أو مسح: الصفحات",
    "With tables: Pages": "مع جداول: الصفحات",
    "Without tables: Pages": "بلا جداول: الصفحات",
  },
  notes: { "full pipeline": "مسار DocAI الكامل", "model alone": "النموذج وحده" },
  tieNote: "لا يمكن الحسم بين ⁦PaddleOCR-VL-1.6⁩ و⁦Qwen3-VL-8B Instruct⁩: الفارق بينهما ⁦1.9⁩ نقطة، وهو ضمن هامش الخطأ.",
  text: {
    "By category: Overall": "الدرجة الإجمالية في كل فئة من فئات المستندات الـ 18. عمود الصفحات هو عدد صفحات الفئة، وأفضل نظام في كل صف مميَّز.",
    "PDF page vs photo or scan": "صفحات PDF الرقمية مقابل الصور والمسوحات، وهي أصعب قراءةً.",
    "Pages with and without tables": "الصفحات التي فيها جدول واحد على الأقل مقابل الصفحات التي لا جداول فيها. الصفحات بلا جداول ليست لها درجة جداول، لذا لا إجمالي لها.",
  },
  glossary: [
    ["Overall", "متوسط دقة النص ⁦(100 − CER)⁩ وTEDS وF1 للأرقام. النطاق بجانبه هو فاصل الثقة 95%: مقدار ما قد تتغير به الدرجة على عيّنة أخرى من الصفحات."],
    ["CER", "معدل خطأ الأحرف: نسبة الأحرف الخاطئة أو الناقصة أو الزائدة. الأقل أفضل."],
    ["WER", "معدل خطأ الكلمات: الشيء نفسه محسوبًا بالكلمات. الأقل أفضل."],
    ["chrF", "مدى تطابق النص مع الإجابة المرجعية، حرفًا بحرف."],
    ["TEDS", "مدى تطابق صفوف كل جدول وأعمدته وخلاياه مع الإجابة المرجعية."],
    ["Table words F1", "كم من الكلمات داخل الجداول قُرئ بشكل صحيح."],
    ["Numbers F1", "كم من الأرقام، مثل المبالغ والتواريخ والمعرّفات، قُرئ بدقة تامة."],
  ],
  method: [
    "**الصفحات**: 947 صفحة حقيقية بالعربية أو الإنجليزية أو كلتيهما، في 18 فئة مثل المالية والحكومة والصحة. وتشمل الصور والمسوحات، لا ملفات PDF النظيفة وحدها.",
    "**الإجابة المرجعية**: صاغ نموذج لغوي مسودة نص كل صفحة وجداولها وأرقامها، ثم راجع شخص كل صفحة وصحّحها.",
    "**الظروف نفسها**: قرأ كل نظام الصفحات نفسها على الجهاز نفسه، بالإعدادات نفسها ومن دون عشوائية، مستخدمًا تعليمات نموذجه الخاصة.",
    "**مُقيِّم واحد**: تمرّ كل إجابة بالتنظيف نفسه، فلا يُحتسب التنسيق مثل markdown أو HTML أو LaTeX، بل المحتوى وحده.",
    "**إنصاف للتخطيط**: يُعاد ترتيب النص المقروء بترتيب مختلف قبل التقييم، وتُقبل الجداول من اليمين إلى اليسار في أي اتجاه.",
    "**كل كلمة تُحسب**: بما فيها الترويسات والتذييلات وأرقام الصفحات ونصوص الشعارات.",
  ],
  caveats: [
    "بنية الجداول في الإجابة المرجعية صاغها نموذج ولم يراجعها شخص، لذا يقيس TEDS جزئيًا الاتفاق مع تلك المسودة. أما F1 لكلمات الجداول فيستخدم الكلمات المراجَعة وحدها.",
    "شُغّل DI-arabic بنسخة مضغوطة بدقة 8 بت، واستخدمت مرحلة الصور في DocAI نموذجًا أصغر من نموذج الإنتاج، لذا قد تختلف نتائج الإنتاج.",
    "شُغّل MinerU من دون إعداداته الخاصة بمنع التكرار، وبلغت 19% من إجاباته حدّ ⁦4,096⁩ رمزًا.",
    "تُقيَّم مخرجات DocAI سطرًا سطرًا، ومخرجات الأنظمة الأخرى منطقةً منطقة. والقطع الأصغر أسهل قليلًا في الترتيب، ما يحسّن CER لـ DocAI قليلًا.",
    "لا تُقيَّم أوصاف DocAI للصور والمخططات، لأنه لا يوجد نظام آخر ينتجها.",
  ],
};

export const LB_COPY: Record<UiLang, LbCopy> = { en, ar };

export const headLabel = (lang: UiLang, h: string) => LB_COPY[lang].head[h] ?? h;
