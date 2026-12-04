// The leaderboard's words, in English and Arabic. The English report text (intros, method, provenance, caveats) is
// read from lib/leaderboard-v1.json as written; the Arabic below translates it item for item, figures unchanged
// (leaderboardCopy.test.ts checks that every number in an English item is in its Arabic one).
import type { UiLang } from "@/lib/i18n";
import { BREAKDOWNS, REPORT, type Breakdown, type View } from "@/lib/leaderboard";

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
    facts: [string, string, string, string];
    board: { label: string; h2: [string, string]; sub: string };
    breakdowns: { label: string; h2: [string, string]; sub: string; tabsAria: string };
    method: { label: string; h2: [string, string]; sub: string; runs: string; shared: string };
    caveats: { label: string; h2: [string, string]; sub: string };
    full: string;
  };
  tabs: Record<Breakdown, string>;
  /** table headings in the report → this language (English: as the report has them) */
  head: Record<string, string>;
  /** the bracketed notes in system names */
  notes: Record<string, string>;
  /** the report's prose, item for item */
  intro: string[];
  tieNote: string;
  text: Partial<Record<Breakdown, string>>;
  method: string[];
  provenance: string[];
  caveats: string[];
}

const section = (name: string) => REPORT[name];

const en: LbCopy = {
  board: {
    viewsAria: "Pages to rank on",
    views: { all: "All pages", ar: "Arabic", en: "English", "ar-en": "Arabic + English" },
    rank: "Rank",
    system: "System",
    ci: "95% CI",
    tie: "≈ not clearly different",
    tieAria: "Not clearly different from the next row",
    sortBy: "Sort by {col}",
    foot: "Scores 0–100 · higher is better · CER and WER: lower is better",
    pages: "Every row scored on {pages} pages",
    tableAria: "Leaderboard table, scrolls horizontally",
    caption: "ProvidusBench v1 leaderboard",
  },
  page: {
    label: "ProvidusBench v1 · leaderboard",
    title: ["How well each parser reads", "real Arabic and English pages."],
    lede: "Seven systems, each scored on the same hand-checked ground-truth pages. Overall is the mean of text accuracy (1 − CER), table structure (TEDS) and numbers (F1).",
    facts: ["ground-truth pages", "systems", "version", "scorer"],
    board: {
      label: "The board",
      h2: ["Overall score,", "with its 95% interval."],
      sub: "Pick a document language to rank on those pages only. Select a column heading to sort by it.",
    },
    breakdowns: {
      label: "Breakdowns",
      h2: ["Where each system", "gains and loses points."],
      sub: "The same seven rows, by metric detail, kind of page and document category. The best figure in each column is marked.",
      tabsAria: "Breakdown",
    },
    method: {
      label: "Method",
      h2: ["How the scores", "are computed."],
      sub: "One scorer, one clean-up and one set of rules for every row.",
      runs: "How each row was run",
      shared: "Shared setup",
    },
    caveats: {
      label: "Caveats",
      h2: ["What the scores", "don't tell you."],
      sub: "Read these before quoting a figure.",
    },
    full: "See every breakdown",
  },
  tabs: {
    Detail: "Detail",
    "Strict vs lenient": "Strict vs lenient",
    "Persian forms": "Persian forms",
    "By category: Overall": "By category",
    "PDF page vs photo or scan": "PDF vs photo or scan",
    "Pages with and without tables": "With and without tables",
    "Reading order (DocAI's)": "Reading order",
    Reliability: "Reliability",
  },
  head: {},
  notes: {},
  intro: section("intro").text,
  tieNote: section("Board").bullets[0],
  text: Object.fromEntries(BREAKDOWNS.filter((b) => section(b).text.length).map((b) => [b, section(b).text.join(" ")])),
  method: section("Method").bullets,
  provenance: section("Provenance").bullets,
  caveats: section("Caveats").bullets,
};

const ar: LbCopy = {
  board: {
    viewsAria: "الصفحات التي يُرتَّب عليها",
    views: { all: "كل الصفحات", ar: "العربية", en: "الإنجليزية", "ar-en": "العربية + الإنجليزية" },
    rank: "المرتبة",
    system: "النظام",
    ci: "فاصل ثقة 95%",
    tie: "≈ لا فرق واضحًا",
    tieAria: "لا فرق واضحًا بينه وبين الصف التالي",
    sortBy: "الترتيب حسب {col}",
    foot: "الدرجات من 0 إلى 100 · الأعلى أفضل · وفي CER وWER الأقل أفضل",
    pages: "كل صف قُيِّم على {pages} صفحة",
    tableAria: "جدول لوحة الصدارة، يُمرَّر أفقيًا",
    caption: "لوحة صدارة ProvidusBench v1",
  },
  page: {
    label: "ProvidusBench v1 · لوحة الصدارة",
    title: ["ما مدى دقة كل محلّل في قراءة", "صفحات عربية وإنجليزية حقيقية."],
    lede: "سبعة أنظمة، قُيِّم كلٌّ منها على صفحات الحقيقة المرجعية نفسها، المراجَعة يدويًا. الإجمالي هو متوسط دقة النص ⁦(1 − CER)⁩ وبنية الجداول (TEDS) والأرقام (F1).",
    facts: ["صفحة حقيقة مرجعية", "أنظمة", "الإصدار", "المُقيِّم"],
    board: {
      label: "اللوحة",
      h2: ["الدرجة الإجمالية،", "مع فاصل الثقة 95%."],
      sub: "اختر لغة المستند لترتيب الأنظمة على تلك الصفحات وحدها. اختر عنوان عمود للترتيب حسبه.",
    },
    breakdowns: {
      label: "التفاصيل",
      h2: ["أين يكسب كل نظام", "النقاط وأين يخسرها."],
      sub: "الصفوف السبعة نفسها، حسب تفاصيل المقاييس ونوع الصفحة وفئة المستند. أفضل رقم في كل عمود مميَّز.",
      tabsAria: "التفصيل",
    },
    method: {
      label: "المنهجية",
      h2: ["كيف تُحسب", "الدرجات."],
      sub: "مُقيِّم واحد، وتنظيف واحد، ومجموعة قواعد واحدة لكل الصفوف.",
      runs: "كيف شُغّل كل صف",
      shared: "الإعداد المشترك",
    },
    caveats: {
      label: "التحفّظات",
      h2: ["ما لا تخبرك", "به الدرجات."],
      sub: "اقرأ هذه قبل الاستشهاد بأي رقم.",
    },
    full: "اطّلع على كل التفاصيل",
  },
  tabs: {
    Detail: "التفاصيل",
    "Strict vs lenient": "صارم أم متساهل",
    "Persian forms": "الأشكال الفارسية",
    "By category: Overall": "حسب الفئة",
    "PDF page vs photo or scan": "PDF أم صورة أو مسح",
    "Pages with and without tables": "مع الجداول وبدونها",
    "Reading order (DocAI's)": "ترتيب القراءة",
    Reliability: "الموثوقية",
  },
  head: {
    Pages: "الصفحات",
    "Overall [95% CI]": "الإجمالي [فاصل ثقة 95%]",
    Overall: "الإجمالي",
    "Table words F1": "F1 لكلمات الجداول",
    "Numbers F1": "F1 للأرقام",
    Tables: "الجداول",
    "Corpus CER": "CER على المجموعة",
    "TEDS per page": "TEDS لكل صفحة",
    "Numbers precision": "دقة الأرقام",
    "Numbers recall": "استرجاع الأرقام",
    "Unmatched blocks": "كتل غير مطابقة",
    "CER lenient": "CER متساهل",
    "WER lenient": "WER متساهل",
    "Numbers F1 lenient": "F1 للأرقام متساهل",
    "Pages (ar, ar-en)": "الصفحات (ar، ar-en)",
    "Per 1,000 Arabic letters": "لكل 1,000 حرف عربي",
    "Pages with any": "صفحات فيها أيٌّ منها",
    Category: "الفئة",
    "PDF: Pages": "PDF: الصفحات",
    "Photo or scan: Pages": "صورة أو مسح: الصفحات",
    "With tables: Pages": "مع جداول: الصفحات",
    "Without tables: Pages": "بلا جداول: الصفحات",
    "Pages with 2+ pairs": "صفحات فيها زوجان أو أكثر",
    "Reading order": "ترتيب القراءة",
    "Ground-truth blocks paired (all pages)": "كتل مرجعية مقترنة (كل الصفحات)",
    "Empty regions": "مناطق فارغة",
  },
  notes: { "production output": "مخرجات الإنتاج", "own answers": "إجاباته وحده" },
  intro: [
    "947 صفحة من الحقيقة المرجعية (كل الصفحات المعتمدة إلا صفحتين (2)، انظر التحفّظات)، الإصدار 2026-11-27. الدرجات على مقياس من 0 إلى 100، باستثناء CER على المجموعة، الذي قد يرفعه النص الزائد فوق 100، والأشكال الفارسية، المحسوبة لكل 1,000 حرف عربي. الأقل أفضل في CER وWER والأشكال الفارسية والمناطق الفارغة؛ والأعلى أفضل في البقية. كل جدول يذكر عدد الصفحات وراء أرقامه، من أصل صفحات الحقيقة المرجعية.",
    "اجتازت الفحوص 1-6 على المُقيِّم e1496becd44b.",
  ],
  tieNote: "لا فرق واضحًا بين ⁦PaddleOCR-VL-1.6⁩ و⁦Qwen3-VL-8B Instruct⁩: فرق الإجمالي ⁦+1.9⁩ [فاصل ثقة 95%: ⁦-0.2⁩، ⁦+4.2⁩]، بإعادة معاينة مزدوجة (paired bootstrap) على الصفحات الـ 947 المتوفرة لكليهما.",
  text: {
    Detail: "CER على المجموعة هو مجموع التعديلات مقسومًا على مجموع أحرف الحقيقة المرجعية، بلا حدّ أعلى: النص المتكرر أو المختلَق قد يرفعه فوق 100. TEDS هو المتوسط على جداول الحقيقة المرجعية، وTEDS لكل صفحة هو متوسط متوسطات جداول كل صفحة. الكتل غير المطابقة هي كتل النموذج التي يقع أقل من 30% من ثلاثيات أحرفها في أي كتلة واحدة من الحقيقة المرجعية (وما قلّ عن 3 أحرف: لا يوجد في أي كتلة)، ولا تملأ أي كتلة مرجعية فيها `[?]`؛ تبقى مباشرة بعد أقرب كتلة مطابقة قبلها، حيث كتبها النموذج، وتُحسب نصًا زائدًا.",
    "Strict vs lenient": "المقياس المتساهل يزيل أيضًا التشكيل العربي، ويوحّد أشكال الألف والياء والتاء المربوطة، والأرقام الهندية وعلامات الترقيم، ويحوّل الحروف اللاتينية إلى أحرف صغيرة.",
    "Persian forms": "عدد `ی ک ہ ۰–۹` في النص المُقيَّم (كتل النص وخلايا الجداول بعد التنظيف وقبل التوحيد) في صفحات `ar` و`ar-en`؛ الأقل أفضل. الدرجات توحّدها مع الحروف العربية التي تشبهها، لكن البحث عن `علي` لا يجد `علی`.",
    "By category: Overall": "الصفحات هي صفحات الحقيقة المرجعية في الفئة. الصف الذي يغطي عددًا أقل يُظهر عدده بعد الرقم، مثل 75.6 (25/31)، ويُقيَّم على تلك الصفحات فقط.",
    "Reading order (DocAI's)": "تخطيط DocAI وترتيبه يحدّدان ترتيب الكتل لكل الصفوف، والصفوف الخمسة على المسار البسيط تتشارك تخطيطًا واحدًا، لذا فهذه درجة لـ DocAI. وهي ليست جزءًا من الإجمالي.",
    Reliability: "نسبة المناطق غير المصوّرة التي لم تُعطِ نصًا ولا جدولًا بعد التنظيف (الترميز وحده، مثل سياج كود فارغ أو جدول فارغ، يُعدّ فارغًا)؛ الأقل أفضل. يُقرأ E4c + DocAI من `result.md`، وليس فيه مناطق.",
  },
  method: [
    "تمرّ إجابة كل منطقة بتنظيف مشترك واحد (أسوار الكود، وأغلفة صفحات HTML، والوسوم، وعلامات markdown، ومعالجة خفيفة لـ LaTeX). تصبح جداول HTML وOTSL وmarkdown كتل جداول؛ وتمرّ خلاياها بمعالجة العلامات وLaTeX نفسها، والجدول الذي لا نص في أي خلية منه يُعدّ فارغًا. وتمرّ كتل نص الحقيقة المرجعية وخلايا جداولها بمعالجة الوسوم والكيانات والعلامات وLaTeX نفسها، فما يُزال لا يُحسب على أي من الطرفين. E4c + DocAI هو ملف `result.md` من DocAI، بلا روابط الصور واقتباسات التحليل البصري وجداول المخططات وقراءاتها.",
    "مناطق أرقام الصفحات فارغة في `_model.json`، لذا يأخذ كل صف يُقرأ بالمناطق نصّها من عنصر `grounding.json` الذي له الإطار نفسه، أي قراءة DocAI له؛ ويأخذ E4c صور الترويسة والتذييل (`header_image` و`footer_image`) بالطريقة نفسها. الصور خارج عدّ المناطق، وتُتخطّى مناطق `image` و`chart`.",
    "التوحيد الصارم: NFKC؛ إزالة محارف التنسيق والتطويل؛ توحيد الأشكال الفارسية مع الحروف العربية التي تشبهها؛ دمج المسافات؛ تتحوّل سلاسل ثلاث نقاط أو أكثر (النقاط الإرشادية) إلى مسافة وتُزال رموز مربعات الاختيار، على الطرفين. تبقى الأرقام الهندية وأرقام ASCII مختلفة.",
    "النص: تُرتَّب كتل النموذج بترتيب الحقيقة المرجعية بحسب احتواء الثلاثيات (0.3 على الأقل)، فلا يُعاقَب الترتيب الخاطئ مرتين. الكتلة التي تقل عن 0.3 مع كل كتل الحقيقة المرجعية تذهب إلى أول كتلة مرجعية فيها `[?]` لم تُطابَق بأي كتلة، بين الكتل التي ذهب إليها جيرانها المطابَقون، إن وُجدت؛ ويمكن لكتلة `[?]` أن تأخذ عدة كتل. وأي كتلة أخرى غير مطابقة تبقى مباشرة بعد أقرب كتلة مطابقة قبلها، حيث كتبها النموذج، وتظل محسوبة. في صفحات `ar` و`ar-en` تقرأ درجات النص أيضًا كل جدول معكوسًا على الطرفين (من اليمين إلى اليسار)، مع الإبقاء على CER الأقل، فلا تُحتسب على القراءة الصحيحة من اليمين إلى اليسار جهتُها. كلمة الحقيقة المرجعية التي فيها `[?]` تستوعب من 0 إلى 2 من كلمات النموذج.",
    "CER وWER: مسافة Levenshtein على الأحرف والكلمات، بحدّ أعلى 1، ومتوسط على الصفحات. chrF: من sacrebleu، رتبة الأحرف 6، رتبة الكلمات 0، beta 2.",
    "TEDS: مسافة تحرير الشجرة الدقيقة (apted) على الشبكات الموسّعة، من الجدول إلى الصفوف إلى الخلايا؛ وكلفة إعادة تسمية الخلية هي Levenshtein مقسومة على الطول الأكبر. يُقيَّم كل جدول من النموذج كما حُلّل ومعكوسًا، ويُؤخذ الأفضل. تُقرن الجداول واحدًا لواحد في كل صفحة، بجشع حسب TEDS؛ جدول الحقيقة المرجعية غير المقترن يأخذ 0، وTEDS الجدول المقترن لا ينزل عن 0. F1 لكلمات الجداول: F1 لمتعدد المجموعات من كلمات الخلايا. وقاعدة `[?]` تنطبق داخل الجداول أيضًا: في كلفة إعادة تسمية خلية الحقيقة المرجعية، وفي كلمات كل جدول عند حساب F1 لكلمات الجداول.",
    "الأرقام: سلاسل الأرقام التي فيها `. , ٫ ٬ : / -`، مع precision وrecall وF1 بالمتوسط الجزئي (micro) على كل الصفحات. المقياس المتساهل يوحّد الأرقام الهندية والفواصل.",
    "الإجمالي = متوسط ⁦100 × (1 − CER)⁩ و⁦100 × TEDS⁩ و100 × F1 للأرقام. فواصل الثقة 95%: bootstrap على الصفحات، 2,000 إعادة معاينة، البذرة 20261203؛ وتُقارن الصفوف المتجاورة بـ bootstrap مزدوج على إعادات المعاينة نفسها.",
  ],
  provenance: [
    "**E4c + DocAI (مخرجات الإنتاج)**: التشغيل نفسه الذي لـ E4c، بصيغة Q8_0؛ سياق 65536، و8 خانات؛ التعليمات: تعليمات E4c الإنتاجية في DocAI؛ مسار e4c في DocAI؛ شُغّل في 2 ديسمبر 2026 (529 صفحة) و3 ديسمبر 2026 (420 صفحة)؛ result.md بعد كل خطوات DocAI.",
    "**E4c (إجاباته وحده)**: docai-arabic-ocr-e4c-Q8_0.gguf (Providus)، بصيغة Q8_0؛ سياق 65536، و8 خانات؛ التعليمات: تعليمات E4c الإنتاجية في DocAI؛ مسار e4c في DocAI؛ شُغّل في 2 ديسمبر 2026 (529 صفحة) و3 ديسمبر 2026 (420 صفحة).",
    "**PaddleOCR-VL-1.6**: PaddleOCR-VL-1.6-F16.gguf (ملف GGUF الرسمي من PaddlePaddle) مع mmproj الخاص به، بصيغة F16؛ سياق 131072، و8 خانات؛ التعليمات: OCR: / Table Recognition: / Formula Recognition:؛ مسار DocAI البسيط؛ شُغّل من 30 نوفمبر إلى 1 ديسمبر 2026.",
    "**Qwen3-VL-8B Instruct**: Qwen3VL-8B-Instruct-F16.gguf (ملف GGUF الرسمي من Qwen)، بصيغة F16؛ سياق 65536، و8 خانات؛ التعليمات: Read all the text in the image. / Convert this table to HTML. / Convert this formula to LaTeX.؛ مسار DocAI البسيط؛ شُغّل من 30 نوفمبر إلى 1 ديسمبر 2026.",
    "**OCRVerse 4B**: OCRVerse.f16.gguf (من mradermacher، تم التحقق بـ sha256)، بصيغة F16؛ سياق 65536، و8 خانات؛ التعليمات: تعليمة واحدة لكل منطقة: استخرج المحتوى الرئيسي، والمعادلات بصيغة LaTeX، والجداول بصيغة HTML؛ مسار DocAI البسيط؛ شُغّل من 30 نوفمبر إلى 1 ديسمبر 2026.",
    "**GLM-OCR**: GLM-OCR-f16.gguf (من ggml-org) مع mmproj بصيغة Q8، وهو الوحيد المنشور، بصيغة F16؛ سياق 131072، و8 خانات؛ التعليمات: Text Recognition: / Table Recognition: / Formula Recognition:؛ مسار DocAI البسيط؛ شُغّل من 30 نوفمبر إلى 1 ديسمبر 2026.",
    "**MinerU 2.5 (2509, 1.2B)**: MinerU2.5-2509-1.2B f16 (من mradermacher)، نسخة محلية أُعيد فيها تعريف رموز جداول OTSL ذات الأرقام 151661-151667 كي يحتفظ بها LM Studio، بصيغة F16؛ سياق 16384، وخانتان (2)؛ التعليمات: Text Recognition: / Table Recognition: / Formula Recognition: (كلٌّ بعد سطر جديد)؛ مسار DocAI البسيط؛ شُغّل من 30 نوفمبر إلى 1 ديسمبر 2026؛ لم تُرسَل إعدادات MinerU الخاصة بمنع التكرار؛ و19% من إجاباته بلغت حدّ 4096 رمزًا.",
    "المسار البسيط: مسار glm-ocr البسيط في DocAI، code-L55 = f6f6689a (عمله الإضافي على الجداول يغيّر مهام E4c فقط)؛ التخطيط PP-DocLayoutV3؛ يقرأ النموذج كل منطقة بتعليمتها الخاصة؛ Docling محجوب.",
    "مسار E4c: مسار E4c الإنتاجي في DocAI، code-L56 = origin/core 540ec105 (PR #334): يتوقف عند الخطأ (fail-closed)، رسم الصفحات بدقة 300 dpi، قصاصات حتى 5 MP، مراحل جداول E4c، إعادة المحاولة 2، و8 عمّال OCR؛ المرحلة البصرية على Qwen3-VL-8B F16 (الإنتاج يستخدم qwen3-vl-235b).",
    "الخدمة: Mac Studio (96 GB)، وLM Studio 0.4.26، ومحرك llama.cpp 2.55.0.",
    "فك الترميز: temperature 0، وtop_p 1e-5، وtop_k 1، وحد أقصى 4096 رمزًا لكل منطقة؛ لا يطبّق LM Studio قيمة repetition_penalty، ويستخدم قيمته الافتراضية 1.1.",
    "الحقيقة المرجعية: ProvidusBench v1: عدد 949 صفحة حقيقة مرجعية معتمدة (الإصدار 2026-11-27)؛ مسودات من gpt-6.2-astra، وكل صفحة راجعها شخص وصحّحها.",
    "المُقيِّم: sha256 `e1496becd44bbe1567c3063e047c73287256050774ab3ce3f056452b6ba50b81` على `run.py` و`pbscore/*.py`.",
  ],
  caveats: [
    "تخطيط جداول الحقيقة المرجعية مأخوذ من مسودة gpt-6.2-astra ولم يراجعه شخص، لذا يقيس TEDS جزئيًا الاتفاق مع تلك المسودة. أما F1 لكلمات الجداول فيستخدم الكلمات المراجَعة فقط.",
    "يعمل E4c بصيغة Q8_0، وجرت مرحلته البصرية على Qwen3-VL-8B F16، لا على qwen3-vl-235b المستخدم في الإنتاج.",
    "ترتيب القراءة هو ترتيب DocAI لا النموذج، ولا يدخل في ترتيب اللوحة.",
    "لم تُرسَل إعدادات MinerU الخاصة بمنع التكرار؛ و19% من إجاباته بلغت حدّ 4096 رمزًا.",
    "F1 للأرقام متوسط جزئي (micro) على كل الصفحات، لذا فإن إجابة واحدة متكررة تكتب آلاف الأرقام تخفض precision الصف في اللوحة كلها.",
    "755 من مسودات الحقيقة المرجعية الـ 947 استخدمت طبقة النص في PDF.",
    "3 صفحات غير معتمدة ولم تُقيَّم: صورتان (2) للمستخدم مكتوبتان بخط اليد، و`Legal/003-ar`. وصفحتان (2) معتمدتان استُبعدتا لأن حقيقتهما المرجعية لا تطابق الصورة: `Other/002-ar` و`Financial/070-ar`.",
    "11 جدولًا من الحقيقة المرجعية في 5 صفحات هي مخططات أعمدة مرسومة كشبكات قيم (`Financial/203-ar` و`Financial/213-en` و`Statistical/010-en` و`Research/035-ar` و`Media/010-en`)؛ تُقيَّم كلماتها نصًا لا جداول، لأن لا صفّ يقرأ مناطق المخططات.",
    "كل كلمة مطبوعة تُحسب، بما فيها الترويسات والتذييلات وأرقام الصفحات ونصوص الشعارات.",
    "خلايا الجدول المقترن تُحسب في TEDS ثم مرة أخرى في CER وWER. وقوائم التسمية والقيمة التي تخزّنها الحقيقة المرجعية جداولَ بعمودين (2) تُحسب في TEDS، فالصف الذي يكتبها أسطرًا نصية يأخذ عليها 0 في TEDS.",
    "يُقرأ E4c + DocAI من `result.md`، كتلةً لكل سطر مطبوع؛ وتُقرأ الصفوف الأخرى كتلةً لكل منطقة تخطيط. والكتل الأصغر أسهل وضعًا في ترتيب الحقيقة المرجعية، ما يساعد CER لـ E4c + DocAI قليلًا.",
    "الكتلة التي تمتد على عدة كتل مرجعية، أو تقع داخل كتلة قصيرة تتفوّق عليها كتلة أطول في الثلاثيات المشتركة، قد توضع مع ذلك في المكان الخطأ وتكلّف صفحتها شيئًا من CER.",
    "يُقيَّم E4c + DocAI على المناطق نفسها التي يُقيَّم عليها كل صف آخر، لذا تُستبعد مخرجات المرحلة البصرية (أوصاف الصور والمخططات، وجداول المخططات وقراءاتها)؛ واحتساب جداول المخططات وقراءاتها نصًا للصفحة يعطي إجماليًا قدره 70.6 [68.9، 72.4] بدل 71.7.",
  ],
};

export const LB_COPY: Record<UiLang, LbCopy> = { en, ar };

export const headLabel = (lang: UiLang, h: string) => LB_COPY[lang].head[h] ?? h;
