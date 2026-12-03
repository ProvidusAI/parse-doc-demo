import type { UiLang } from "./i18n";

/** A sub-category: its English and Arabic names and the page types (as the manifest names them) it holds. */
export type Subcategory = [en: string, ar: string, types: string[]];

/** Each dataset category split into sub-categories, one per document type of the final page set (e.g. Financial → Invoices).
 * Page types are matched without regard to case. A page type not listed here lands in "More" (see subcategoryOf). */
export const SUBCATEGORIES: Record<string, Subcategory[]> = {
  financial: [
    ["Invoices", "الفواتير", ["Invoices"]],
    ["Receipts", "الإيصالات", ["Receipts"]],
    ["Financial Statements", "القوائم المالية", ["Financial Statements"]],
    ["Financial Reports", "التقارير المالية", ["Financial Reports"]],
    ["Utility Statements", "فواتير الخدمات", ["Utility Statements"]],
  ],
  government: [
    ["Official Notices", "الإعلانات الرسمية", ["Official Notices"]],
    ["Regulations", "الأنظمة واللوائح", ["Regulations"]],
    ["Tender Documents", "وثائق المناقصات", ["Tender Documents"]],
    ["Forms and Applications", "النماذج والطلبات", ["Forms and Applications"]],
  ],
  travel_transport: [
    ["Tickets and Boarding Passes", "التذاكر وبطاقات الصعود", ["Tickets and Boarding Passes"]],
    ["Permits and Forms", "التصاريح والنماذج", ["Permits and Forms"]],
    ["Visa and Entry Forms", "نماذج التأشيرة والدخول", ["Visa and Entry Forms"]],
    ["Fees, Fares and Timetables", "الرسوم والأجرة والجداول", ["Fees, Fares and Timetables"]],
    ["Traffic Rules and Fines", "قواعد المرور والمخالفات", ["Traffic Rules and Fines"]],
    ["Hajj and Umrah", "الحج والعمرة", ["Hajj and Umrah"]],
    ["Travel Insurance", "تأمين السفر", ["Travel Insurance"]],
  ],
  media: [
    ["Newspapers and Magazines", "الصحف والمجلات", ["Newspapers and Magazines"]],
    ["Press Releases", "البيانات الصحفية", ["Press Releases"]],
    ["Press Clippings", "القصاصات الصحفية", ["Press Clippings"]],
    ["Media Kits and Ads", "الحقائب الإعلامية والإعلانات", ["Media Kits and Ads"]],
    ["Forms and Licences", "النماذج والتراخيص", ["Forms and Licences"]],
    ["Regulations and Guides", "اللوائح والأدلة", ["Regulations and Guides"]],
  ],
  research: [
    ["Research Papers", "الأبحاث العلمية", ["Research Papers"]],
  ],
  statistical: [
    ["Statistical Reports", "التقارير الإحصائية", ["Statistical Reports"]],
    ["Economic and Trade", "الاقتصاد والتجارة", ["Economic and Trade"]],
    ["Labour and Population", "العمل والسكان", ["Labour and Population"]],
    ["Price Indices", "مؤشرات الأسعار", ["Price Indices"]],
    ["Yearbooks", "الكتب الإحصائية السنوية", ["Yearbooks"]],
  ],
  legal: [
    ["Laws", "القوانين", ["Laws"]],
    ["Contracts and Templates", "العقود والنماذج", ["Contracts and Templates"]],
    ["Court Forms and Fees", "نماذج المحاكم ورسومها", ["Court Forms and Fees"]],
    ["Court Judgments", "الأحكام القضائية", ["Court Judgments"]],
    ["Arbitration", "التحكيم", ["Arbitration"]],
    ["Legal Guides", "الأدلة القانونية", ["Legal Guides"]],
  ],
  business: [
    ["Proposals", "العروض والمقترحات", ["Proposals"]],
    ["Tenders and Bids", "المناقصات والعطاءات", ["Tenders and Bids"]],
    ["Quotations and Purchase Orders", "عروض الأسعار وأوامر الشراء", ["Quotations and Purchase Orders"]],
    ["Contracts and Agreements", "العقود والاتفاقيات", ["Contracts and Agreements"]],
    ["Company Formation", "تأسيس الشركات", ["Company Formation"]],
    ["Forms and Applications", "النماذج والطلبات", ["Forms and Applications"]],
    ["Guides", "الأدلة", ["Guides"]],
  ],
  administrative: [
    ["Circulars and Notices", "التعاميم والإشعارات", ["Circulars and Notices"]],
    ["HR Forms", "نماذج الموارد البشرية", ["HR Forms"]],
    ["Policies and Manuals", "السياسات والأدلة", ["Policies and Manuals"]],
    ["Procurement and Tenders", "المشتريات والمناقصات", ["Procurement and Tenders"]],
    ["Regulations", "الأنظمة واللوائح", ["Regulations"]],
  ],
  educational: [
    ["Forms and Applications", "النماذج والطلبات", ["Forms and Applications"]],
    ["Calendars and Exam Schedules", "التقويمات وجداول الاختبارات", ["Calendars and Exam Schedules"]],
    ["Study Plans and Courses", "الخطط الدراسية والمقررات", ["Study Plans and Courses"]],
    ["Records and Reports", "السجلات والتقارير", ["Records and Reports"]],
    ["Fees", "الرسوم الدراسية", ["Fees"]],
    ["Guides and Regulations", "الأدلة واللوائح", ["Guides and Regulations"]],
  ],
  other: [
    ["Guides and Brochures", "الأدلة والكتيبات", ["Guides and Brochures"]],
    ["Heritage and Museums", "التراث والمتاحف", ["Heritage and Museums"]],
    ["Application Forms", "نماذج الطلبات", ["Application Forms"]],
    ["Menus", "قوائم الطعام", ["Menus"]],
    ["Tariffs", "التعرفات", ["Tariffs"]],
    ["Agriculture", "الزراعة", ["Agriculture"]],
    ["Charity and NGOs", "العمل الخيري والمنظمات غير الربحية", ["Charity and NGOs"]],
  ],
  chemical: [
    ["Safety Data Sheets", "صحائف بيانات السلامة", ["Safety Data Sheets"]],
    ["Technical Data Sheets", "صحائف البيانات الفنية", ["Technical Data Sheets"]],
    ["Lab Forms and Reports", "نماذج المختبرات وتقاريرها", ["Lab Forms and Reports"]],
    ["Permits and Restricted Lists", "التصاريح وقوائم المواد المقيدة", ["Permits and Restricted Lists"]],
    ["Pesticides", "المبيدات", ["Pesticides"]],
    ["Guidelines and Regulations", "الإرشادات واللوائح", ["Guidelines and Regulations"]],
  ],
  health: [
    ["Medical Forms", "النماذج الطبية", ["Medical Forms"]],
    ["Insurance", "التأمين الصحي", ["Insurance"]],
    ["Patient Leaflets and Guides", "نشرات المرضى وأدلتهم", ["Patient Leaflets and Guides"]],
    ["Vaccination", "التطعيم", ["Vaccination"]],
    ["Drug Prices", "أسعار الأدوية", ["Drug Prices"]],
    ["Policies and Guidelines", "السياسات والإرشادات", ["Policies and Guidelines"]],
  ],
  manufacturing: [
    ["Production and Purchase Forms", "نماذج الإنتاج والشراء", ["Production and Purchase Forms"]],
    ["Inspection and Quality Control", "الفحص وضبط الجودة", ["Inspection and Quality Control"]],
    ["Technical Data Sheets", "صحائف البيانات الفنية", ["Technical Data Sheets"]],
    ["Conformity and Certificates", "المطابقة والشهادات", ["Conformity and Certificates"]],
    ["Licensing and Registration", "الترخيص والتسجيل", ["Licensing and Registration"]],
    ["Catalogues and Profiles", "الكتالوجات وملفات الشركات", ["Catalogues and Profiles"]],
    ["Guides and Regulations", "الأدلة واللوائح", ["Guides and Regulations"]],
  ],
  marine: [
    ["Port Tariffs and Fees", "تعرفة الموانئ ورسومها", ["Port Tariffs and Fees"]],
    ["Cargo Documents", "مستندات البضائع", ["Cargo Documents"]],
    ["Forms and Licences", "النماذج والتراخيص", ["Forms and Licences"]],
    ["Circulars and Notices", "التعاميم والإشعارات", ["Circulars and Notices"]],
    ["Regulations and Guides", "اللوائح والأدلة", ["Regulations and Guides"]],
  ],
  municipality: [
    ["Permits and Forms", "التصاريح والنماذج", ["Permits and Forms"]],
    ["Building Regulations", "اشتراطات البناء", ["Building Regulations"]],
    ["Fees and Fines", "الرسوم والمخالفات", ["Fees and Fines"]],
    ["Guides and Procedures", "الأدلة والإجراءات", ["Guides and Procedures"]],
  ],
  postal: [
    ["Postal and Customs Forms", "النماذج البريدية والجمركية", ["Postal and Customs Forms"]],
    ["Service Forms", "نماذج الخدمات", ["Service Forms"]],
    ["Tariffs and Rates", "التعرفات والأسعار", ["Tariffs and Rates"]],
    ["Policies and Rights", "السياسات والحقوق", ["Policies and Rights"]],
    ["Reports", "التقارير", ["Reports"]],
    ["Guides and Notices", "الأدلة والإشعارات", ["Guides and Notices"]],
  ],
  sports: [
    ["Match Reports and Results", "تقارير المباريات ونتائجها", ["Match Reports and Results"]],
    ["Registration and Entry Forms", "نماذج التسجيل والمشاركة", ["Registration and Entry Forms"]],
    ["Event Schedules and Programmes", "جداول الفعاليات وبرامجها", ["Event Schedules and Programmes"]],
    ["Regulations", "اللوائح والأنظمة", ["Regulations"]],
  ],
};

/** Where page types no sub-category lists go, so a new page type shows up rather than vanishing. */
export const MORE: Subcategory = ["More", "أخرى", []];

/** The index of a page type's sub-category within its category, or -1 when none lists it. */
export function subcategoryOf(category: string, pageType: string): number {
  const t = pageType.trim().toLowerCase();
  return (SUBCATEGORIES[category] ?? []).findIndex(([, , types]) => types.some((x) => x.toLowerCase() === t));
}

export const subcategoryName = (s: Subcategory, lang: UiLang) => (lang === "ar" ? s[1] : s[0]);
