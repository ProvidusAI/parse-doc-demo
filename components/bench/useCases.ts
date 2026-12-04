// Use cases per industry (/industries/<slug>), each shown with the clearest real page we have for it. Each `about`
// was checked against that page's parsed text; the page's numbers (blocks, tables, time, fields) are read from its
// DocAI result when the page is built, never typed in here.
import type { UiLang } from "@/lib/i18n";

interface CaseWords {
  name: string;
  /** what the chosen page is */
  about: string;
  /** document types the use case covers */
  docs: string[];
  /** what DocAI pulls out for this use case */
  extracts: string;
  impact: string[];
}

export interface UseCase {
  /** site page id */
  page: string;
  en: CaseWords;
  ar: CaseWords;
}

export const CASES: Record<string, UseCase[]> = {
  financials: [
    {
      page: "financial/invoices-01",
      en: {
        name: "Supplier Invoice Reconciliation",
        about: "This bilingual Saudi tax invoice lists supplier and customer details in Arabic and English, a line-item table with quantity, VAT, and freight, and the grand total.",
        docs: ["Tax invoices", "Supplier invoices", "Credit notes"],
        extracts: "ProvidusAI pulls the invoice number and dates, supplier and customer details, every line item with its quantity, unit price, and VAT, and the grand total.",
        impact: ["Reconcile each invoice with its purchase order and goods receipt", "Catch VAT, line-total, and duplicate errors before payment", "Save clean invoices to your ERP as drafts for approval"],
      },
      ar: {
        name: "مطابقة فواتير المورّدين",
        about: "تعرض هذه الفاتورة الضريبية السعودية ثنائية اللغة بيانات المورّد والعميل بالعربية والإنجليزية، وجدول بنود بالكمية والضريبة والشحن، والمجموع الكلي.",
        docs: ["الفواتير الضريبية", "فواتير المورّدين", "الإشعارات الدائنة"],
        extracts: "يستخرج ProvidusAI رقم الفاتورة وتواريخها، وبيانات المورّد والعميل، وكل بند بكميته وسعر وحدته وضريبته، والمجموع الكلي.",
        impact: ["مطابقة كل فاتورة مع أمر الشراء وإيصال استلام البضاعة", "اكتشاف أخطاء الضريبة ومجاميع البنود والتكرار قبل الدفع", "حفظ الفواتير السليمة في نظام تخطيط الموارد كمسودات للاعتماد"],
      },
    },
    {
      page: "financial/receipts-07",
      en: {
        name: "Petty Cash & Card Spend",
        about: "This Arabic retail receipt shows the date and receipt number, an item table with quantities and prices, and a totals block with the discount, net amount, and item count.",
        docs: ["Till receipts", "Card slips", "Expense claims"],
        extracts: "ProvidusAI pulls the merchant, the date and time, each item with its quantity and price, any discount, and the amount paid.",
        impact: ["Reconcile receipts with the card statement and ledger", "Flag duplicate receipts before month-end", "Read faded, crumpled, and phone-photographed receipts"],
      },
      ar: {
        name: "المصروفات النثرية وإنفاق البطاقات",
        about: "يعرض إيصال المتجر العربي هذا التاريخ ورقم الإيصال، وجدول أصناف بالكميات والأسعار، وخانة مجاميع بالخصم والصافي وعدد القطع.",
        docs: ["إيصالات نقاط البيع", "إيصالات البطاقات", "مطالبات المصروفات"],
        extracts: "يستخرج ProvidusAI التاجر والتاريخ والوقت، وكل صنف بكميته وسعره، وأي خصم، والمبلغ المدفوع.",
        impact: ["مطابقة الإيصالات مع كشف البطاقة والدفتر", "تعليم الإيصالات المكررة قبل نهاية الشهر", "قراءة الإيصالات الباهتة والمجعّدة والمصوّرة بالهاتف"],
      },
    },
    {
      page: "financial/financial-reports-03",
      en: {
        name: "Financial Statement Analysis",
        about: "This Arabic interim consolidated income statement from Al Rajhi Bank reports financing and investment income, returns, fees and net income for the three and nine months to 30 September 2024, compared with 2023.",
        docs: ["Annual and interim reports", "Financial statements", "Notes and disclosures"],
        extracts: "ProvidusAI reads each statement table cell by cell, with its row and column headings, reporting periods and the notes behind each figure.",
        impact: ["Fill your spreading template without retyping a line", "Link every figure to its source cell", "Send unclear values to an analyst for confirmation"],
      },
      ar: {
        name: "تحليل القوائم المالية",
        about: "تعرض قائمة الدخل المرحلية الموحدة هذه لمصرف الراجحي بالعربية دخل التمويل والاستثمار والعوائد والرسوم وصافي الدخل لفترتي الثلاثة والتسعة أشهر المنتهية في 30 سبتمبر 2024، مقارنة بعام 2023.",
        docs: ["التقارير السنوية والمرحلية", "القوائم المالية", "الإيضاحات والإفصاحات"],
        extracts: "يقرأ ProvidusAI كل جدول في القائمة خلية بخلية، مع عناوين الصفوف والأعمدة وفترات التقرير والإيضاحات وراء كل رقم.",
        impact: ["تعبئة نموذج التحليل المالي دون إعادة كتابة أي سطر", "ربط كل رقم بخليته في المصدر", "إحالة القيم غير الواضحة إلى محلل لتأكيدها"],
      },
    },
  ],
  insurance: [
    {
      page: "health/medical-forms-04",
      en: {
        name: "Policy Application Verification",
        about: "A bilingual medical examination form: a section the applicant fills in (ID, medicines, allergies, chronic conditions) and a physical-examination checklist for the doctor.",
        docs: ["Policy applications", "Medical examination forms", "Identity documents"],
        extracts: "Applicant identity, declared medicines, allergies and conditions, examination results and the doctor's sign-off.",
        impact: ["Quote and bind policies faster", "Apply the same risk checks to every applicant", "Keep the evidence behind each underwriting decision"],
      },
      ar: {
        name: "التحقق من طلبات الوثائق",
        about: "نموذج فحص طبي ثنائي اللغة: قسم يعبّئه المتقدم (الهوية، الأدوية، الحساسية، الأمراض المزمنة) وقائمة فحص جسدي يعبّئها الطبيب.",
        docs: ["طلبات الوثائق", "نماذج الفحص الطبي", "وثائق الهوية"],
        extracts: "هوية المتقدم، والأدوية والحساسية والأمراض المصرّح بها، ونتائج الفحص، واعتماد الطبيب.",
        impact: ["إصدار عروض الأسعار والوثائق أسرع", "تطبيق فحوص المخاطر نفسها على كل متقدم", "الاحتفاظ بالأدلة وراء كل قرار اكتتاب"],
      },
    },
    {
      page: "health/insurance-01",
      en: {
        name: "Health Claim Review",
        about: "An Abu Dhabi National Takaful reimbursement claim form: member details, bank details for settlement and the member's declaration.",
        docs: ["Claim forms", "Medical bills", "Receipts"],
        extracts: "Company and principal names, card number, bank name, IBAN and account details, and the signed declaration.",
        impact: ["Settle straightforward claims the same day", "Cross-check claims against bills to surface fraud", "Give adjusters a defensible audit trail"],
      },
      ar: {
        name: "مراجعة المطالبات الصحية",
        about: "نموذج مطالبة استرداد من شركة أبوظبي الوطنية للتكافل: بيانات العضو، والبيانات المصرفية للتسوية، وإقرار العضو.",
        docs: ["نماذج المطالبات", "الفواتير الطبية", "الإيصالات"],
        extracts: "اسم الشركة والمشترك الرئيسي، ورقم البطاقة، واسم البنك ورقم الآيبان وبيانات الحساب، والإقرار الموقّع.",
        impact: ["تسوية المطالبات البسيطة في اليوم نفسه", "مطابقة المطالبات بالفواتير لكشف الاحتيال", "منح المسوّين سجل تدقيق يمكن الدفاع عنه"],
      },
    },
    {
      page: "health/medical-forms-02",
      en: {
        name: "Diagnosis & Coverage Checks",
        about: "An Arabic medical report form from a Saudi health directorate: patient fields (name, ID, nationality, age, occupation, medical record number) and the doctor's report.",
        docs: ["Medical reports", "Discharge summaries", "Clinic reports"],
        extracts: "Patient name, ID, nationality, age and medical record number, with the diagnosis and treatment the doctor records.",
        impact: ["Confirm each claim is medically supported", "Read Arabic medical reports without translation", "Flag missing diagnosis or treatment details early"],
      },
      ar: {
        name: "فحص التشخيص والتغطية",
        about: "نموذج تقرير طبي عربي من مديرية صحية سعودية: حقول المريض (الاسم، الهوية، الجنسية، العمر، المهنة، رقم السجل الطبي) وتقرير الطبيب.",
        docs: ["التقارير الطبية", "ملخصات الخروج", "تقارير العيادات"],
        extracts: "اسم المريض وهويته وجنسيته وعمره ورقم سجله الطبي، مع التشخيص والعلاج الذي يدوّنه الطبيب.",
        impact: ["التأكد من أن كل مطالبة مدعومة طبيًا", "قراءة التقارير الطبية العربية دون ترجمة", "كشف نقص التشخيص أو العلاج مبكرًا"],
      },
    },
  ],
  healthcare: [
    {
      page: "health/medical-forms-05",
      en: {
        name: "Patient intake & triage",
        about: "A Ministry of Health emergency department visit form printed from the hospital system: barcode, patient, and visit date and time, in Arabic and English.",
        docs: ["Emergency visit forms", "Referral forms", "Registration forms"],
        extracts: "Patient identity, visit date and time, licence and record numbers, and the department that received the patient.",
        impact: ["Register patients without re-typing forms", "Get visit details into the clinical system sooner", "Ease the front desk at peak times"],
      },
      ar: {
        name: "استقبال المرضى والفرز",
        about: "نموذج مراجعة إسعافية من وزارة الصحة مطبوع من نظام المستشفى: باركود، والمريض، وتاريخ الزيارة ووقتها، بالعربية والإنجليزية.",
        docs: ["نماذج زيارات الطوارئ", "نماذج الإحالة", "نماذج التسجيل"],
        extracts: "هوية المريض، وتاريخ الزيارة ووقتها، وأرقام الترخيص والسجل، والقسم الذي استقبل المريض.",
        impact: ["تسجيل المرضى دون إعادة كتابة النماذج", "إيصال بيانات الزيارة إلى النظام السريري أسرع", "تخفيف ضغط مكتب الاستقبال في أوقات الذروة"],
      },
    },
    {
      page: "health/medical-forms-08",
      en: {
        name: "Consent & health-record registration",
        about: "A Dubai NABIDH consent form to register a patient's health record, in Arabic and English: patient details, a legal representative for under-18s, signature and date.",
        docs: ["Consent forms", "Health-record registration", "Release-of-information forms"],
        extracts: "Patient and representative details, contact numbers, the relationship to the patient, signature and date.",
        impact: ["Prove consent was given before data is shared", "Find unsigned or incomplete forms automatically", "Keep consent records searchable"],
      },
      ar: {
        name: "الموافقات وتسجيل السجلات الصحية",
        about: "نموذج موافقة نابض في دبي لتسجيل السجل الصحي للمريض، بالعربية والإنجليزية: بيانات المريض، والوكيل القانوني لمن هم دون 18 عامًا، والتوقيع والتاريخ.",
        docs: ["نماذج الموافقة", "تسجيل السجل الصحي", "نماذج الإفصاح عن المعلومات"],
        extracts: "بيانات المريض والوكيل، وأرقام التواصل، وصلة القرابة بالمريض، والتوقيع والتاريخ.",
        impact: ["إثبات الحصول على الموافقة قبل مشاركة البيانات", "اكتشاف النماذج غير الموقّعة أو الناقصة تلقائيًا", "إبقاء سجلات الموافقة قابلة للبحث"],
      },
    },
    {
      page: "health/vaccination-02",
      en: {
        name: "Clinical schedules & guidelines",
        about: "An Arabic childhood immunization schedule: a vaccine-by-age table with notes and footnotes.",
        docs: ["Immunization schedules", "Clinical guidelines", "Hospital policies"],
        extracts: "Each vaccine with its doses and ages from the table, plus the notes that qualify them.",
        impact: ["Turn published guidance into structured rules", "Answer staff questions from the source table", "Check patient records against the schedule"],
      },
      ar: {
        name: "الجداول والإرشادات السريرية",
        about: "جدول تطعيمات الأطفال بالعربية: جدول اللقاحات حسب العمر مع ملاحظات وحواشٍ.",
        docs: ["جداول التطعيم", "الإرشادات السريرية", "سياسات المستشفيات"],
        extracts: "كل لقاح بجرعاته وأعماره من الجدول، مع الملاحظات التي تقيّدها.",
        impact: ["تحويل الإرشادات المنشورة إلى قواعد منظمة", "الإجابة عن أسئلة الطاقم من الجدول الأصلي", "مطابقة سجلات المرضى بالجدول"],
      },
    },
  ],
  "supply-chain": [
    {
      page: "manufacturing/production-and-purchase-forms-01",
      en: {
        name: "Procurement & invoice matching",
        about: "A manufacturing purchase order: buyer, vendor and ship-to blocks, PO number and date, and a line-item table.",
        docs: ["Purchase orders", "Proforma and commercial invoices", "Goods receipts"],
        extracts: "PO number and date, buyer, vendor and ship-to, and each line with item, quantity, unit price and total.",
        impact: ["Match orders, invoices and receipts automatically", "Pay only for what arrived, at the agreed price", "Free buyers from chasing paperwork"],
      },
      ar: {
        name: "المشتريات ومطابقة الفواتير",
        about: "أمر شراء تصنيعي: بيانات المشتري والمورّد وعنوان الشحن، ورقم أمر الشراء وتاريخه، وجدول البنود.",
        docs: ["أوامر الشراء", "الفواتير المبدئية والتجارية", "إشعارات الاستلام"],
        extracts: "رقم أمر الشراء وتاريخه، والمشتري والمورّد وعنوان الشحن، وكل بند بصنفه وكميته وسعره ومجموعه.",
        impact: ["مطابقة الأوامر والفواتير والاستلام تلقائيًا", "الدفع مقابل ما وصل فقط وبالسعر المتفق عليه", "إعفاء فرق الشراء من ملاحقة الأوراق"],
      },
    },
    {
      page: "postal/postal-and-customs-forms-05",
      en: {
        name: "Customs entry & clearance",
        about: "A CN23 customs declaration in Arabic and French: sender and addressee, sender's reference, contents and the instructions for declaring them.",
        docs: ["Customs declarations", "Commercial invoices", "Certificates of origin"],
        extracts: "Sender and addressee, references, each item's description, quantity, weight and value, and the declared total.",
        impact: ["File customs entries before goods arrive", "Reduce misdeclaration penalties", "Keep declarations consistent with invoices"],
      },
      ar: {
        name: "التخليص الجمركي",
        about: "إقرار جمركي CN23 بالعربية والفرنسية: المرسل والمرسل إليه، ومرجع المرسل، والمحتويات وتعليمات التصريح بها.",
        docs: ["الإقرارات الجمركية", "الفواتير التجارية", "شهادات المنشأ"],
        extracts: "المرسل والمرسل إليه، والمراجع، ووصف كل مادة وكميتها ووزنها وقيمتها، والقيمة الإجمالية المصرّح بها.",
        impact: ["تقديم البيانات الجمركية قبل وصول البضاعة", "تقليل غرامات التصريح الخاطئ", "إبقاء الإقرارات متسقة مع الفواتير"],
      },
    },
    {
      page: "marine/cargo-documents-03",
      en: {
        name: "Freight & shipping documents",
        about: "A bilingual container booking form from a shipping agency: voyage and booking number, shipper and consignee, and cargo details across five tables.",
        docs: ["Container bookings", "Cargo manifests", "Bills of lading"],
        extracts: "Voyage and booking number, shipper and consignee with their addresses, customs broker, and container and cargo details.",
        impact: ["Book and track shipments without re-keying", "Check bookings against manifests and invoices", "Audit freight charges line by line"],
      },
      ar: {
        name: "مستندات الشحن والنقل",
        about: "نموذج حجز حاويات ثنائي اللغة من وكالة شحن: رقم الرحلة والحجز، والشاحن والمرسل إليه، وتفاصيل البضاعة في خمسة جداول.",
        docs: ["حجوزات الحاويات", "بيانات الحمولة", "بوالص الشحن"],
        extracts: "رقم الرحلة والحجز، والشاحن والمرسل إليه بعناوينهما، والمخلّص الجمركي، وتفاصيل الحاويات والبضاعة.",
        impact: ["حجز الشحنات وتتبعها دون إعادة إدخال", "مطابقة الحجوزات ببيانات الحمولة والفواتير", "تدقيق رسوم الشحن بندًا ببند"],
      },
    },
  ],
};

/** Extra words the search matches for each use case (by its page): synonyms, and Arabic singulars of the plurals
 * used above, since Arabic broken plurals (فواتير / فاتورة) don't contain their singular. */
export const CASE_KEYS: Record<string, Record<UiLang, string>> = {
  "financial/invoices-01": { en: "AP payables vendor bill VAT invoice", ar: "فاتورة ضريبة مورد حسابات دائنة" },
  "financial/receipts-07": { en: "expense receipt slip till petty cash card spend", ar: "إيصال مصروف شراء متجر نثرية بطاقة" },
  "financial/financial-reports-03": { en: "annual report balance sheet bank statements", ar: "قائمة مالية تقرير سنوي ميزانية بنك مصرف" },
  "health/medical-forms-04": { en: "medical exam policy application underwriting", ar: "اكتتاب فحص طبي تأمين وثيقة طلب" },
  "health/insurance-01": { en: "claim reimbursement takaful insurance", ar: "مطالبة استرداد تكافل تأمين" },
  "health/medical-forms-02": { en: "medical report diagnosis doctor hospital", ar: "تقرير طبي تشخيص طبيب مستشفى" },
  "health/medical-forms-05": { en: "emergency patient registration referral triage", ar: "طوارئ إسعاف مريض تسجيل إحالة" },
  "health/medical-forms-08": { en: "consent signature NABIDH health record", ar: "موافقة توقيع سجل صحي نابض" },
  "health/vaccination-02": { en: "vaccination vaccine immunization guideline", ar: "تطعيم لقاح جدول إرشادات" },
  "manufacturing/production-and-purchase-forms-01": { en: "PO purchase order three-way match procurement", ar: "أمر شراء مشتريات مورد مطابقة" },
  "postal/postal-and-customs-forms-05": { en: "customs CN23 declaration clearance HS code", ar: "جمارك جمركي إقرار تخليص" },
  "marine/cargo-documents-03": { en: "shipping container booking bill of lading manifest freight", ar: "شحن حاوية حجز بوليصة ميناء" },
};

export const CASE_COPY = {
  en: {
    label: "Use cases",
    h: ["One real page", "for every use case."],
    sub: "For each use case we picked the clearest real page in the corpus. Open it to see everything DocAI read from it.",
    docs: "Documents",
    extracts: "What ProvidusAI extracts",
    impact: "Impact",
    found: "What DocAI read on this page",
    blocks: "blocks",
    tables: "tables",
    seconds: "s",
    fields: "Fields extracted",
    open: "Open the page",
  },
  ar: {
    label: "حالات الاستخدام",
    h: ["صفحة حقيقية واحدة", "لكل حالة استخدام."],
    sub: "اخترنا لكل حالة استخدام أوضح صفحة حقيقية في المجموعة. افتحها لترى كل ما قرأه DocAI منها.",
    docs: "المستندات",
    extracts: "ما يستخرجه ProvidusAI",
    impact: "الأثر",
    found: "ما قرأه DocAI في هذه الصفحة",
    blocks: "مقطعًا",
    tables: "جداول",
    seconds: "ث",
    fields: "الحقول المستخرجة",
    open: "افتح الصفحة",
  },
} satisfies Record<UiLang, unknown>;

export const SEARCH_COPY = {
  en: {
    label: "Search industries, use cases and documents",
    placeholder: "Try “invoice”, “claim” or “customs”",
    none: "No matches. Try “receipt”, “consent” or “purchase order”.",
    industry: "Industry",
    useCase: "Use case",
    document: "Document",
  },
  ar: {
    label: "ابحث في القطاعات وحالات الاستخدام والمستندات",
    placeholder: "جرّب «فاتورة» أو «مطالبة» أو «جمارك»",
    none: "لا نتائج. جرّب «إيصال» أو «موافقة» أو «أمر شراء».",
    industry: "قطاع",
    useCase: "حالة استخدام",
    document: "مستند",
  },
} satisfies Record<UiLang, unknown>;

/** The page's real numbers, from its DocAI result. */
export interface CaseStats {
  blocks: number;
  tables: number;
  seconds: number | null;
  model: string | null;
  fields: string[];
}
