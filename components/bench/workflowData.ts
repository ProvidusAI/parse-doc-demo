// The workflow demos (/workflows): for each industry, real input pages from the corpus (opened with DocAI's real
// parsing and extraction), then a rules + reconciliation step and an output document. Steps 2 and 3 are SAMPLE
// content, labelled on the page, until DocAI runs reconciliation on matched document sets; replace `rules`,
// `report` and `output` with real runs then. Every page id must be visible on the site (lib/manifest.ts).
import type { UiLang } from "@/lib/i18n";

export type Check = "match" | "flag";

interface Words {
  name: string;
  /** one line for the hub card */
  card: string;
  /** what the demo does, for its tags */
  tags: string[];
  title: string;
  lede: string;
  /** checks DocAI applies to the extracted fields */
  rules: string[];
  /** [check, documents compared, result, note] */
  report: [string, string, Check, string][];
  output: {
    title: string;
    /** [label, value] */
    fields: [string, string][];
    status: string;
  };
}

export interface Workflow {
  slug: string;
  /** input pages (site page ids), in reading order */
  docs: string[];
  /** a short key for the output JSON */
  key: string;
  en: Words;
  ar: Words;
}

export const WORKFLOWS: Workflow[] = [
  {
    slug: "financials",
    key: "payables_reconciliation",
    docs: [
      "e4c/030_invoices_081_invoice_vat_p1",
      "financial/invoices",
      "e4c/064_receipts_001_receipt_arabic-english_p1",
      "financial/receipts",
      "financial/utility_statements",
    ],
    en: {
      name: "Financials",
      card: "Invoices, receipts and utility bills turned into a reconciled payables report.",
      tags: ["Invoices", "Receipts", "Utility bills"],
      title: "From invoices and receipts to a reconciled payables report.",
      lede: "DocAI reads Arabic and English invoices, receipts and utility statements, extracts every line item, tax and total, checks them against each other and hands finance a reconciliation it can sign off.",
      rules: [
        "Invoice total equals its line items plus VAT",
        "VAT is 15% of the taxable amount",
        "Every invoice has a payment receipt for the same vendor and amount",
        "The vendor's VAT number is the same on invoice and receipt",
        "Every document falls inside the reporting period",
      ],
      report: [
        ["Line items + VAT = total", "Invoice", "match", ""],
        ["VAT at 15%", "Invoice", "match", ""],
        ["Invoice ↔ receipt amount", "Invoice, receipt", "flag", "Receipt is SAR 0.18 lower than the invoice"],
        ["Vendor VAT number", "Invoice, receipt", "match", ""],
        ["Billing period", "Utility statement", "match", ""],
      ],
      output: {
        title: "Payables reconciliation summary",
        fields: [["Period", "October 2021"], ["Documents", "5"], ["Checks passed", "4 of 5"], ["Exceptions", "1 amount mismatch"]],
        status: "Ready for approval after 1 exception is cleared",
      },
    },
    ar: {
      name: "المالية",
      card: "فواتير وإيصالات وفواتير خدمات تتحول إلى تقرير مطابقة للمدفوعات.",
      tags: ["فواتير", "إيصالات", "فواتير خدمات"],
      title: "من الفواتير والإيصالات إلى تقرير مطابقة للمدفوعات.",
      lede: "يقرأ DocAI الفواتير والإيصالات وكشوف الخدمات بالعربية والإنجليزية، ويستخرج كل بند وضريبة ومجموع، ثم يطابقها ببعضها ويسلّم فريق المالية تقرير مطابقة جاهزًا للاعتماد.",
      rules: [
        "مجموع الفاتورة يساوي بنودها مضافًا إليها ضريبة القيمة المضافة",
        "الضريبة تساوي 15% من المبلغ الخاضع للضريبة",
        "لكل فاتورة إيصال دفع بالمورّد نفسه والمبلغ نفسه",
        "الرقم الضريبي للمورّد واحد في الفاتورة والإيصال",
        "كل مستند يقع ضمن فترة التقرير",
      ],
      report: [
        ["البنود + الضريبة = المجموع", "الفاتورة", "match", ""],
        ["الضريبة بنسبة 15%", "الفاتورة", "match", ""],
        ["مبلغ الفاتورة ↔ الإيصال", "الفاتورة، الإيصال", "flag", "مبلغ الإيصال أقل من الفاتورة بـ 0.18 ريال"],
        ["الرقم الضريبي للمورّد", "الفاتورة، الإيصال", "match", ""],
        ["فترة الفوترة", "كشف الخدمات", "match", ""],
      ],
      output: {
        title: "ملخص مطابقة المدفوعات",
        fields: [["الفترة", "أكتوبر 2021"], ["المستندات", "5"], ["الفحوص الناجحة", "4 من 5"], ["الاستثناءات", "عدم تطابق في مبلغ واحد"]],
        status: "جاهز للاعتماد بعد معالجة استثناء واحد",
      },
    },
  },
  {
    slug: "insurance",
    key: "claim_review",
    docs: [
      "added/health/041-abu-dhabi-national-takaful-reimbursement-claim-form_p1",
      "added/health/042-salama-islamic-arab-insurance-neuron-claim-form-member-reimb_p1",
      "added/health/043-fmc-healthcare-via-american-university-in-the-emirates-reimb_p1",
      "added/health/050-university-of-wollongong-dubai-reimbursement-claim-form-inay_p1",
      "health/06-arabic",
      "health/07-arabic",
    ],
    en: {
      name: "Insurance",
      card: "Reimbursement claim forms checked against medical reports before a decision.",
      tags: ["Claim forms", "Medical reports", "Clinic reports"],
      title: "From reimbursement claims to a reviewed claim, ready to decide.",
      lede: "DocAI reads claim forms from Gulf insurers alongside the medical and clinic reports behind them, extracts member, treatment and amount details, and shows the claims team what matches and what is missing.",
      rules: [
        "Member and policy number are present and well formed",
        "Patient name on the claim matches the medical report",
        "Treatment date falls inside the policy period",
        "Claimed amount equals the attached invoices",
        "The member's declaration is signed and dated",
      ],
      report: [
        ["Policy number", "Claim form", "match", ""],
        ["Patient name", "Claim form, medical report", "match", ""],
        ["Treatment date", "Claim form, clinic report", "match", ""],
        ["Claimed vs invoiced amount", "Claim form", "flag", "No invoice attached for the claimed amount"],
        ["Signed declaration", "Claim form", "match", ""],
      ],
      output: {
        title: "Claim review summary",
        fields: [["Claim type", "Medical reimbursement"], ["Documents", "6"], ["Checks passed", "4 of 5"], ["Missing", "Treatment invoice"]],
        status: "Pending: invoice requested from the member",
      },
    },
    ar: {
      name: "التأمين",
      card: "نماذج مطالبات الاسترداد تُطابَق مع التقارير الطبية قبل اتخاذ القرار.",
      tags: ["نماذج المطالبات", "التقارير الطبية", "تقارير العيادات"],
      title: "من مطالبات الاسترداد إلى مطالبة مُراجَعة جاهزة للقرار.",
      lede: "يقرأ DocAI نماذج المطالبات من شركات التأمين الخليجية مع التقارير الطبية وتقارير العيادات المرفقة بها، ويستخرج بيانات العضو والعلاج والمبالغ، ويوضح لفريق المطالبات ما يتطابق وما ينقص.",
      rules: [
        "رقم العضوية ورقم الوثيقة موجودان وبالصيغة الصحيحة",
        "اسم المريض في المطالبة يطابق التقرير الطبي",
        "تاريخ العلاج يقع ضمن فترة الوثيقة",
        "المبلغ المطالب به يساوي الفواتير المرفقة",
        "إقرار العضو موقّع ومؤرّخ",
      ],
      report: [
        ["رقم الوثيقة", "نموذج المطالبة", "match", ""],
        ["اسم المريض", "نموذج المطالبة، التقرير الطبي", "match", ""],
        ["تاريخ العلاج", "نموذج المطالبة، تقرير العيادة", "match", ""],
        ["المبلغ المطالب به مقابل الفواتير", "نموذج المطالبة", "flag", "لا توجد فاتورة مرفقة بالمبلغ المطالب به"],
        ["الإقرار الموقّع", "نموذج المطالبة", "match", ""],
      ],
      output: {
        title: "ملخص مراجعة المطالبة",
        fields: [["نوع المطالبة", "استرداد طبي"], ["المستندات", "6"], ["الفحوص الناجحة", "4 من 5"], ["الناقص", "فاتورة العلاج"]],
        status: "قيد الانتظار: طُلبت الفاتورة من العضو",
      },
    },
  },
  {
    slug: "healthcare",
    key: "patient_intake",
    docs: [
      "health/09-arabic",
      "health/10-arabic",
      "added/health/065-corewell-health-general-consent-for-treatment-and-release-of_p1",
      "added/health/058-immunize-org-immunization-schedule-arabic_p1",
    ],
    en: {
      name: "Healthcare",
      card: "Examination, emergency and consent forms merged into one patient record.",
      tags: ["Examination forms", "Consent forms", "Vaccination schedules"],
      title: "From intake forms to one complete patient record.",
      lede: "DocAI reads medical examination, emergency visit and consent forms in Arabic and English, extracts patient details, vitals and signatures, and checks they agree before the record reaches the clinical system.",
      rules: [
        "Patient name, ID and date of birth agree across every form",
        "The consent form is signed and dated",
        "Vital signs are recorded and within plausible ranges",
        "Each vaccination is recorded against the schedule",
        "Every required field is filled in",
      ],
      report: [
        ["Patient identity", "Examination, emergency forms", "match", ""],
        ["Consent signed", "Consent form", "match", ""],
        ["Vital signs", "Examination form", "match", ""],
        ["Vaccinations", "Vaccination schedule", "flag", "Date missing for 1 dose"],
        ["Required fields", "All forms", "match", ""],
      ],
      output: {
        title: "Patient intake record",
        fields: [["Forms merged", "4"], ["Consent", "Signed"], ["Checks passed", "4 of 5"], ["Follow-up", "1 vaccination date"]],
        status: "Record created; 1 item for the nurse to confirm",
      },
    },
    ar: {
      name: "الرعاية الصحية",
      card: "نماذج الفحص والطوارئ والموافقة تُدمج في سجل مريض واحد.",
      tags: ["نماذج الفحص", "نماذج الموافقة", "جداول التطعيم"],
      title: "من نماذج الاستقبال إلى سجل مريض واحد مكتمل.",
      lede: "يقرأ DocAI نماذج الفحص الطبي وزيارات الطوارئ والموافقة بالعربية والإنجليزية، ويستخرج بيانات المريض والعلامات الحيوية والتواقيع، ويتحقق من اتساقها قبل وصول السجل إلى النظام السريري.",
      rules: [
        "اسم المريض ورقم هويته وتاريخ ميلاده متطابقة في كل النماذج",
        "نموذج الموافقة موقّع ومؤرّخ",
        "العلامات الحيوية مسجّلة وضمن نطاقات معقولة",
        "كل تطعيم مسجّل مقابل الجدول",
        "كل الحقول المطلوبة مكتملة",
      ],
      report: [
        ["هوية المريض", "نموذجا الفحص والطوارئ", "match", ""],
        ["توقيع الموافقة", "نموذج الموافقة", "match", ""],
        ["العلامات الحيوية", "نموذج الفحص", "match", ""],
        ["التطعيمات", "جدول التطعيم", "flag", "تاريخ جرعة واحدة غير مسجّل"],
        ["الحقول المطلوبة", "كل النماذج", "match", ""],
      ],
      output: {
        title: "سجل استقبال المريض",
        fields: [["النماذج المدمجة", "4"], ["الموافقة", "موقّعة"], ["الفحوص الناجحة", "4 من 5"], ["للمتابعة", "تاريخ تطعيم واحد"]],
        status: "أُنشئ السجل؛ بند واحد بانتظار تأكيد التمريض",
      },
    },
  },
  {
    slug: "supply-chain",
    key: "three_way_match",
    docs: [
      "manufacturing/02-eng",
      "manufacturing/16-arabic",
      "manufacturing/09-eng",
      "marine/08-arabic",
      "postal/05-arabic",
      "postal/03-eng",
    ],
    en: {
      name: "Supply chain & logistics",
      card: "Purchase orders, invoices, receiving and shipping papers in a three-way match.",
      tags: ["Purchase orders", "Invoices", "Customs & shipping"],
      title: "From purchase order to delivery, matched three ways.",
      lede: "DocAI reads purchase orders, proforma invoices, receiving checklists, cargo manifests and customs declarations, extracts quantities, prices and parties, and matches what was ordered, billed and received.",
      rules: [
        "Received quantities equal the purchase order",
        "Invoice unit prices equal the purchase order",
        "Consignee is the same on order, manifest and customs declaration",
        "Customs declaration carries HS codes and a declared value",
        "Goods passed receiving inspection before payment",
      ],
      report: [
        ["Ordered vs received quantity", "Purchase order, receiving checklist", "flag", "2 units short on one line"],
        ["Unit prices", "Purchase order, proforma invoice", "match", ""],
        ["Consignee", "Order, cargo manifest, customs form", "match", ""],
        ["HS codes and value", "Customs declaration", "match", ""],
        ["Receiving inspection", "Receiving checklist", "match", ""],
      ],
      output: {
        title: "Three-way match report",
        fields: [["Documents", "6"], ["Lines matched", "Ordered, billed, received"], ["Checks passed", "4 of 5"], ["Exception", "Short delivery, 2 units"]],
        status: "Hold payment on 1 line until the shortfall is credited",
      },
    },
    ar: {
      name: "سلاسل الإمداد والخدمات اللوجستية",
      card: "أوامر الشراء والفواتير ووثائق الاستلام والشحن في مطابقة ثلاثية.",
      tags: ["أوامر الشراء", "الفواتير", "الجمارك والشحن"],
      title: "من أمر الشراء إلى التسليم، بمطابقة ثلاثية.",
      lede: "يقرأ DocAI أوامر الشراء والفواتير المبدئية وقوائم فحص الاستلام وبيانات الحمولة والإقرارات الجمركية، ويستخرج الكميات والأسعار والأطراف، ويطابق ما طُلب وما فُوتر وما استُلم.",
      rules: [
        "الكميات المستلمة تساوي أمر الشراء",
        "أسعار الوحدات في الفاتورة تساوي أمر الشراء",
        "المرسَل إليه واحد في أمر الشراء وبيان الحمولة والإقرار الجمركي",
        "الإقرار الجمركي يتضمن رموز النظام المنسق وقيمة مصرّحًا بها",
        "اجتازت البضاعة فحص الاستلام قبل الدفع",
      ],
      report: [
        ["الكمية المطلوبة مقابل المستلمة", "أمر الشراء، قائمة فحص الاستلام", "flag", "نقص وحدتين في بند واحد"],
        ["أسعار الوحدات", "أمر الشراء، الفاتورة المبدئية", "match", ""],
        ["المرسَل إليه", "أمر الشراء، بيان الحمولة، الإقرار الجمركي", "match", ""],
        ["رموز النظام المنسق والقيمة", "الإقرار الجمركي", "match", ""],
        ["فحص الاستلام", "قائمة فحص الاستلام", "match", ""],
      ],
      output: {
        title: "تقرير المطابقة الثلاثية",
        fields: [["المستندات", "6"], ["البنود المطابقة", "المطلوب والمفوتر والمستلم"], ["الفحوص الناجحة", "4 من 5"], ["الاستثناء", "نقص في التسليم بوحدتين"]],
        status: "إيقاف الدفع لبند واحد حتى يُعوَّض النقص",
      },
    },
  },
];

export const workflow = (slug: string) => WORKFLOWS.find((w) => w.slug === slug);

/** The page text around the workflows, in both languages. */
export const WF_COPY = {
  en: {
    hub: {
      label: "Industries",
      title: ["The documents your industry", "runs on, end to end."],
      lede: "Each industry shows its main use cases on real pages, then follows its documents through the whole workflow: DocAI parses and extracts the input pages, applies the business rules, reconciles the documents against each other and produces the final output.",
      steps: ["Input documents", "Rules & reconciliation", "Output document"],
      stepsSub: ["Parsing and extraction on real pages", "Checks across documents, with a report", "The final document your team acts on"],
      open: "View industry",
    },
    page: {
      label: "Workflow",
      back: "All industries",
      s1: "Input documents",
      s1h: ["Real pages,", "parsed and extracted."],
      s1sub: "These are real pages from the corpus. Open one to see DocAI's parsed chunks, how it splits the page and the fields it extracts.",
      s2: "Rules & reconciliation",
      s2h: ["Every field checked", "against the others."],
      s2sub: "DocAI applies the rules below to the extracted fields and compares the documents with each other. Anything that doesn't agree is flagged for a person to review.",
      rulesH: "Rules",
      reportH: "Reconciliation report",
      cols: ["Check", "Documents", "Result"],
      match: "Match",
      flag: "Flagged",
      s3: "Output document",
      s3h: ["One document", "your team can act on."],
      s3sub: "The reconciled result as a document for people and as structured data for your systems.",
      sample: "◆ Sample output — illustrates the step; not yet run on these pages",
      doc: "Document",
      json: "Structured output",
      status: "Status",
      next: "Next industry",
    },
  },
  ar: {
    hub: {
      label: "القطاعات",
      title: ["المستندات التي يقوم عليها", "قطاعك، من البداية إلى النهاية."],
      lede: "يعرض كل قطاع أهم حالات استخدامه على صفحات حقيقية، ثم يتتبع مستنداته عبر سير العمل كاملًا: يحلّل DocAI صفحات الإدخال ويستخرج بياناتها، ويطبّق قواعد العمل، ويطابق المستندات ببعضها، ثم يُصدر المستند النهائي.",
      steps: ["مستندات الإدخال", "القواعد والمطابقة", "المستند النهائي"],
      stepsSub: ["التحليل والاستخراج على صفحات حقيقية", "فحوص بين المستندات مع تقرير", "المستند النهائي الذي يعمل عليه فريقك"],
      open: "استعرض القطاع",
    },
    page: {
      label: "سير العمل",
      back: "كل القطاعات",
      s1: "مستندات الإدخال",
      s1h: ["صفحات حقيقية،", "محلَّلة ومستخرَجة."],
      s1sub: "هذه صفحات حقيقية من المجموعة. افتح أي صفحة لترى المقاطع التي حلّلها DocAI، وكيف قسّم الصفحة، والحقول التي استخرجها.",
      s2: "القواعد والمطابقة",
      s2h: ["كل حقل يُفحص", "مقابل بقية الحقول."],
      s2sub: "يطبّق DocAI القواعد التالية على الحقول المستخرجة ويقارن المستندات ببعضها. وكل ما لا يتطابق يُعلَّم لمراجعته من قِبل شخص.",
      rulesH: "القواعد",
      reportH: "تقرير المطابقة",
      cols: ["الفحص", "المستندات", "النتيجة"],
      match: "مطابق",
      flag: "للمراجعة",
      s3: "المستند النهائي",
      s3h: ["مستند واحد", "يعمل عليه فريقك."],
      s3sub: "النتيجة بعد المطابقة، مستندًا يقرؤه الناس وبيانات منظّمة لأنظمتك.",
      sample: "◆ مخرجات نموذجية — توضّح الخطوة، ولم تُشغَّل بعد على هذه الصفحات",
      doc: "المستند",
      json: "المخرجات المنظّمة",
      status: "الحالة",
      next: "القطاع التالي",
    },
  },
} satisfies Record<UiLang, unknown>;

/** The integrations page. Logos are the brands' own, in public/integrations (from Iconify: gilbarbara Logos CC0,
 * theSVG MIT (incl. Odoo), selfh.st CC BY 4.0 for Power Automate, CoreUI Brands CC0 for NetSuite); each brand owns its mark.
 * None is live yet: every one shows "Coming soon" until the team confirms otherwise. */
export const CONNECTORS: { group: Record<UiLang, string>; note: Record<UiLang, string>; items: [name: string, logo: string][] }[] = [
  { group: { en: "CRMs", ar: "أنظمة إدارة العملاء" }, note: { en: "Send extracted fields to customer and deal records.", ar: "أرسل الحقول المستخرجة إلى سجلات العملاء والصفقات." }, items: [["Salesforce", "salesforce"], ["Microsoft Dynamics 365", "dynamics-365"], ["HubSpot", "hubspot"], ["Zoho CRM", "zoho"]] },
  { group: { en: "Software", ar: "البرمجيات" }, note: { en: "Post reconciled documents to ERP and accounting.", ar: "أرسل المستندات المطابَقة إلى أنظمة تخطيط الموارد والمحاسبة." }, items: [["NetSuite", "netsuite"], ["Odoo", "odoo"], ["SAP", "sap"], ["Oracle", "oracle"], ["QuickBooks", "quickbooks"], ["Xero", "xero"]] },
  { group: { en: "Apps", ar: "التطبيقات" }, note: { en: "Pick up documents where your team already keeps them.", ar: "اجلب المستندات من حيث يحفظها فريقك." }, items: [["SharePoint", "sharepoint"], ["Google Drive", "google-drive"], ["OneDrive", "onedrive"], ["Dropbox", "dropbox"], ["Outlook", "outlook"], ["Gmail", "gmail"]] },
  { group: { en: "Tools", ar: "الأدوات" }, note: { en: "Start DocAI from the automation you already run.", ar: "شغّل DocAI من أدوات الأتمتة التي تستخدمها." }, items: [["Microsoft Power Automate", "power-automate"], ["Zapier", "zapier"], ["Make", "make"], ["n8n", "n8n"], ["Slack", "slack"], ["Microsoft Teams", "teams"]] },
];

export const INT_COPY = {
  en: {
    label: "Integrations",
    title: ["Connect DocAI", "to the systems you run."],
    lede: "Parsed, extracted and reconciled documents flow into your CRM, ERP and everyday tools. These connectors are on the way; today you can connect any system through the DocAI API.",
    soon: "Coming soon",
    api: "Use the DocAI API",
    apiNote: "Every connector here is built on the same API you can use today.",
    docs: "Read the docs",
    ask: "Need a connector that isn't listed?",
    talk: "Talk to us",
  },
  ar: {
    label: "التكاملات",
    title: ["اربط DocAI", "بالأنظمة التي تعمل عليها."],
    lede: "تنتقل المستندات المحلَّلة والمستخرَجة والمطابَقة إلى نظام إدارة العملاء وتخطيط الموارد وأدواتك اليومية. هذه الموصلات قيد الإعداد، ويمكنك اليوم ربط أي نظام عبر واجهة DocAI البرمجية.",
    soon: "قريبًا",
    api: "استخدم واجهة DocAI البرمجية",
    apiNote: "كل موصل هنا مبني على الواجهة البرمجية نفسها المتاحة لك اليوم.",
    docs: "اقرأ التوثيق",
    ask: "تحتاج موصلًا غير مدرج؟",
    talk: "تواصل معنا",
  },
} satisfies Record<UiLang, unknown>;
