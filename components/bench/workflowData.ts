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
  /** what the industry uses ProvidusAI for, listed on the hub card */
  uses: string[];
  /** this industry's line under the third workflow step, if not the hub's */
  final?: string;
  /** this industry's own section label/headings/lines, where they differ from the shared ones */
  page?: {
    casesLabel?: string; casesH?: string[]; casesSub?: string;
    s1h?: string[]; s1sub?: string; s2h?: string[]; s2sub?: string; s3h?: string[]; s3sub?: string;
  };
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
      "financial/invoices-02",
      "financial/invoices-01",
      "financial/receipts-01",
      "financial/receipts-04",
      "financial/utility-statements-06",
    ],
    en: {
      name: "Finance & Accounts Payable",
      card: "ProvidusAI reconciles invoices, receipts and statements against your books before payment.",
      uses: ["Petty cash & card spend", "Supplier invoice reconciliation", "VAT invoice checks"],
      final: "Finance receives one payables report.",
      page: {
        casesH: ["How ProvidusAI Fares in Parsing", "Different Finance Documents"],
        casesSub: "Here are some of the most common finance document use cases where ProvidusAI excels.",
        s1h: ["Parse any invoice,", "receipt, and statement"],
        s1sub: "Each page opens to ProvidusAI's parsed chunks, its page splits and the fields it extracted, with every value tied to its place on the page.",
        s2h: ["ProvidusAI Checks Every Figure", "Against Your Documents"],
        s2sub: "ProvidusAI runs the rules below on the extracted fields and compares the documents with each other. Code calculates every total and VAT amount, and any mismatch goes to your finance team for review.",
        s3h: ["Approve Payment From", "Reconciled Reports"],
        s3sub: "ProvidusAI delivers the result in two forms: as a readable summary for your finance team and as structured JSON for your ERP.",
      },
      tags: ["Invoices", "Receipts", "Utility bills"],
      title: "ProvidusAI Reconciles Every Invoice and Receipt Before You Pay",
      lede: "ProvidusAI reads Arabic and English invoices, receipts, and utility statements, extracts every value, VAT amount, and total, and checks each document against the rest.",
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
      name: "المالية والحسابات الدائنة",
      card: "يطابق ProvidusAI الفواتير والإيصالات والكشوف مع دفاترك قبل الدفع.",
      uses: ["المصروفات النثرية وإنفاق البطاقات", "مطابقة فواتير المورّدين", "فحص فواتير ضريبة القيمة المضافة"],
      final: "يتسلّم فريق المالية تقرير مدفوعات واحدًا.",
      page: {
        casesH: ["كيف يؤدي ProvidusAI في تحليل", "مختلف المستندات المالية"],
        casesSub: "إليك بعضًا من أكثر حالات استخدام المستندات المالية شيوعًا التي يتفوق فيها ProvidusAI.",
        s1h: ["حلّل أي فاتورة", "أو إيصال أو كشف"],
        s1sub: "تفتح كل صفحة على المقاطع التي حلّلها ProvidusAI، وتقسيمات الصفحة، والحقول التي استخرجها، مع ربط كل قيمة بموضعها في الصفحة.",
        s2h: ["يتحقق ProvidusAI من كل رقم", "مقابل مستنداتك"],
        s2sub: "يطبّق ProvidusAI القواعد التالية على الحقول المستخرجة ويقارن المستندات ببعضها. تُحسب كل المجاميع ومبالغ الضريبة برمجيًا، وأي اختلاف يُحال إلى فريق المالية لمراجعته.",
        s3h: ["اعتمد الدفع من", "تقارير مطابَقة"],
        s3sub: "يسلّم ProvidusAI النتيجة بصيغتين: ملخص مقروء لفريق المالية، وبيانات JSON منظّمة لنظام تخطيط الموارد.",
      },
      tags: ["فواتير", "إيصالات", "فواتير خدمات"],
      title: "يطابق ProvidusAI كل فاتورة وإيصال قبل أن تدفع",
      lede: "يقرأ ProvidusAI الفواتير والإيصالات وكشوف الخدمات بالعربية والإنجليزية، ويستخرج كل قيمة ومبلغ ضريبة ومجموع، ويطابق كل مستند مع بقية المستندات.",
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
      "health/insurance-01",
      "health/insurance-02",
      "health/insurance-03",
      "health/insurance-04",
      "health/medical-forms-02",
      "health/medical-forms-03",
    ],
    en: {
      name: "Insurance",
      card: "ProvidusAI checks every claim against the policy and agreed rates before your claims officer decides.",
      uses: ["Health claim review", "Death claim verification", "Employer premium reconciliation"],
      final: "Your claims team receives one claim review.",
      page: {
        casesLabel: "Insurance AI Use Cases",
        casesH: ["How ProvidusAI Manages", "Insurance Document Workflows"],
        casesSub: "Explore how ProvidusAI fares across different types of insurance document workflows.",
      },
      tags: ["Claim forms", "Medical reports", "Clinic reports"],
      title: "Verify Every Claim Before Your Claims Officer Makes a Decision",
      lede: "ProvidusAI reads claim forms from insurers with the medical and clinic reports behind them. It extracts member, treatment, and amount details, then shows your claims team what agrees and what is missing.",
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
      card: "يطابق ProvidusAI كل مطالبة مع الوثيقة والأسعار المتفق عليها قبل أن يقرر موظف المطالبات.",
      uses: ["مراجعة المطالبات الصحية", "التحقق من مطالبات الوفاة", "مطابقة أقساط أصحاب العمل"],
      final: "يتسلّم فريق المطالبات مراجعة واحدة للمطالبة.",
      page: {
        casesLabel: "حالات استخدام الذكاء الاصطناعي في التأمين",
        casesH: ["كيف يدير ProvidusAI", "سير عمل مستندات التأمين"],
        casesSub: "استكشف أداء ProvidusAI عبر أنواع مختلفة من سير عمل مستندات التأمين.",
      },
      tags: ["نماذج المطالبات", "التقارير الطبية", "تقارير العيادات"],
      title: "تحقّق من كل مطالبة قبل أن يتخذ موظف المطالبات قراره",
      lede: "يقرأ ProvidusAI نماذج المطالبات من شركات التأمين مع التقارير الطبية وتقارير العيادات المرفقة بها، ويستخرج بيانات العضو والعلاج والمبالغ، ثم يوضح لفريق المطالبات ما يتطابق وما ينقص.",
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
    slug: "supply-chain",
    key: "three_way_match",
    docs: [
      "manufacturing/production-and-purchase-forms-01",
      "manufacturing/production-and-purchase-forms-05",
      "manufacturing/inspection-and-quality-control-03",
      "marine/cargo-documents-01",
      "postal/postal-and-customs-forms-05",
      "postal/postal-and-customs-forms-03",
    ],
    en: {
      name: "Supply Chain & Logistics",
      card: "ProvidusAI reconciles supplier invoices, site tickets, and shipment files with your orders and freight contracts.",
      uses: ["Supplier invoice reconciliation", "Freight invoice audit", "Import & customs document checks"],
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
      card: "يطابق ProvidusAI فواتير المورّدين وتذاكر المواقع وملفات الشحن مع طلباتك وعقود الشحن.",
      uses: ["مطابقة فواتير المورّدين", "تدقيق فواتير الشحن", "فحص مستندات الاستيراد والجمارك"],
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
  {
    slug: "healthcare",
    key: "patient_intake",
    docs: [
      "health/medical-forms-04",
      "health/medical-forms-05",
      "health/medical-forms-11",
      "health/vaccination-02",
    ],
    en: {
      name: "Healthcare",
      card: "ProvidusAI assesses and verifies intake and consent forms against each other, building a unified patient record.",
      uses: ["Patient intake & admissions", "Consent & health-record registration", "Clinical schedules & guidelines"],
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
      card: "يقيّم ProvidusAI نماذج الاستقبال والموافقة ويتحقق منها مقابل بعضها، ليبني سجلًا موحّدًا للمريض.",
      uses: ["استقبال المرضى والتنويم", "الموافقات وتسجيل السجلات الصحية", "الجداول والإرشادات السريرية"],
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
];

export const workflow = (slug: string) => WORKFLOWS.find((w) => w.slug === slug);

/** The page text around the workflows, in both languages. */
export const WF_COPY = {
  en: {
    hub: {
      label: "Industries",
      title: ["Document Workflows For Every Industry,", "Powered by ProvidusAI"],
      lede: "ProvidusAI automates document workflows across various use cases for different industries. Parse and extract structured data from your documents, apply your business rules, and perform reconciliation to verify values against different documents.",
      steps: ["Intake", "Rules & Reconciliation", "Final Output"],
      stepsSub: ["ProvidusAI parses and extracts every page.", "Your rules test each document against the others.", "Your team gets a final report to approve."],
      open: "View industry",
    },
    page: {
      label: "Workflow",
      back: "All Industries",
      s1: "Intake",
      s1h: ["Real pages,", "parsed and extracted."],
      s1sub: "These are real pages from the corpus. Open one to see DocAI's parsed chunks, how it splits the page and the fields it extracts.",
      s2: "Rules & Reconciliation",
      s2h: ["Every field checked", "against the others."],
      s2sub: "DocAI applies the rules below to the extracted fields and compares the documents with each other. Anything that doesn't agree is flagged for a person to review.",
      rulesH: "Rules",
      reportH: "Reconciliation report",
      cols: ["Check", "Documents", "Result"],
      match: "Match",
      flag: "Flagged",
      s3: "Final Output",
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
      title: ["سير عمل المستندات لكل قطاع،", "بقوة ProvidusAI"],
      lede: "يؤتمت ProvidusAI سير عمل المستندات عبر حالات استخدام متنوعة في مختلف القطاعات. حلّل مستنداتك واستخرج منها بيانات منظّمة، وطبّق قواعد عملك، وأجرِ المطابقة للتحقق من القيم بين المستندات المختلفة.",
      steps: ["الاستلام", "القواعد والمطابقة", "المخرجات النهائية"],
      stepsSub: ["يحلّل ProvidusAI كل صفحة ويستخرج بياناتها.", "تختبر قواعدك كل مستند مقابل المستندات الأخرى.", "يحصل فريقك على تقرير نهائي لاعتماده."],
      open: "استعرض القطاع",
    },
    page: {
      label: "سير العمل",
      back: "كل القطاعات",
      s1: "الاستلام",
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
      s3: "المخرجات النهائية",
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
  { group: { en: "CRM Integrations", ar: "تكاملات إدارة العملاء" }, note: { en: "Extracted fields from KYC files, contracts, and claim forms update the matching customer record.", ar: "تُحدِّث الحقول المستخرجة من ملفات «اعرف عميلك» والعقود ونماذج المطالبات سجلَّ العميل المطابق." }, items: [["Salesforce", "salesforce"], ["Microsoft Dynamics 365", "dynamics-365"], ["HubSpot", "hubspot"], ["Zoho CRM", "zoho"]] },
  { group: { en: "ERP & Accounting", ar: "تخطيط الموارد والمحاسبة" }, note: { en: "Reconciled invoices reach your ERP as drafts, and your approver still releases every payment.", ar: "تصل الفواتير المطابَقة إلى نظام تخطيط الموارد كمسودات، ويبقى المعتمِد لديك هو من يُصدر كل دفعة." }, items: [["NetSuite", "netsuite"], ["Odoo", "odoo"], ["SAP", "sap"], ["Oracle", "oracle"], ["QuickBooks", "quickbooks"], ["Xero", "xero"]] },
  { group: { en: "Storage & Email", ar: "التخزين والبريد الإلكتروني" }, note: { en: "ProvidusAI collects invoices, statements, and claim files straight from shared drives and inboxes.", ar: "يجمع ProvidusAI الفواتير والكشوف وملفات المطالبات مباشرة من المجلدات المشتركة وصناديق البريد." }, items: [["SharePoint", "sharepoint"], ["Google Drive", "google-drive"], ["OneDrive", "onedrive"], ["Dropbox", "dropbox"], ["Outlook", "outlook"], ["Gmail", "gmail"]] },
  { group: { en: "Automation & Messaging", ar: "الأتمتة والمراسلة" }, note: { en: "Run ProvidusAI from your existing automations and send exceptions to the team chat your reviewers use.", ar: "شغّل ProvidusAI من أدوات الأتمتة لديك، وأرسل الاستثناءات إلى محادثة الفريق التي يستخدمها المراجعون." }, items: [["Microsoft Power Automate", "power-automate"], ["Zapier", "zapier"], ["Make", "make"], ["n8n", "n8n"], ["Slack", "slack"], ["Microsoft Teams", "teams"]] },
];

export const INT_COPY = {
  en: {
    label: "Document AI Integrations",
    title: ["Connect ProvidusAI to your", "CRM, ERP & Other Tools"],
    lede: "ProvidusAI sends extracted fields, reconciled totals, and flagged exceptions into your business-critical tools. While native connectors roll out, the API and MCP server link ProvidusAI to your own apps and agents.",
    soon: "Coming soon",
    api: "Use the DocAI API",
    apiNote: "Every connector here is built on the same API you can use today.",
    docs: "Read the docs",
    ask: "Need a connector that isn't listed?",
    talk: "Talk to us",
  },
  ar: {
    label: "تكاملات الذكاء الاصطناعي للمستندات",
    title: ["اربط ProvidusAI بأنظمة CRM", "وERP وأدواتك الأخرى"],
    lede: "يرسل ProvidusAI الحقول المستخرجة والمجاميع المطابَقة والاستثناءات المعلَّمة إلى أدواتك الأساسية في العمل. وإلى أن تكتمل الموصلات الجاهزة، تربط الواجهة البرمجية وخادم MCP بين ProvidusAI وتطبيقاتك ووكلائك.",
    soon: "قريبًا",
    api: "استخدم واجهة DocAI البرمجية",
    apiNote: "كل موصل هنا مبني على الواجهة البرمجية نفسها المتاحة لك اليوم.",
    docs: "اقرأ التوثيق",
    ask: "تحتاج موصلًا غير مدرج؟",
    talk: "تواصل معنا",
  },
} satisfies Record<UiLang, unknown>;
