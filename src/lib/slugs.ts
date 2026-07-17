export interface LocalizedSlug {
  generator: string;
  dashboard: string;
  history: string;
  guides: string;
  help: string;
  terms: string;
  privacy: string;
}

export const languagesList = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español (Spanish)' },
  { code: 'fr', name: 'Français (French)' },
  { code: 'de', name: 'Deutsch (German)' },
  { code: 'ur', name: 'اردو (Urdu)' },
  { code: 'ar', name: 'العربية (Arabic)' },
  { code: 'zh', name: '中文 (Chinese)' },
  { code: 'hi', name: 'हिन्दी (Hindi)' },
  { code: 'pt', name: 'Português (Portuguese)' },
  { code: 'ru', name: 'Русский (Russian)' },
  { code: 'ja', name: '日本語 (Japanese)' },
  { code: 'it', name: 'Italiano (Italian)' },
  { code: 'nl', name: 'Nederlands (Dutch)' },
  { code: 'pl', name: 'Polski (Polish)' },
  { code: 'tr', name: 'Türkçe (Turkish)' },
  { code: 'id', name: 'Bahasa Indonesia (Indonesian)' },
  { code: 'ko', name: '한국어 (Korean)' },
  { code: 'vi', name: 'Tiếng Việt (Vietnamese)' },
  { code: 'sv', name: 'Svenska (Swedish)' },
  { code: 'bn', name: 'বাংলা (Bengali)' },
  { code: 'uk', name: 'Українська (Ukrainian)' },
];

export const localizedSlugs: Record<string, LocalizedSlug> = {
  en: {
    generator: 'free-invoice-generator',
    dashboard: 'dashboard',
    history: 'invoice-history',
    guides: 'guides',
    help: 'invoicing-support',
    terms: 'terms-of-service',
    privacy: 'privacy-policy',
  },
  es: {
    generator: 'generador-de-facturas-gratis',
    dashboard: 'panel-de-control',
    history: 'historial-de-facturas',
    guides: 'guias-de-facturacion',
    help: 'soporte-y-ayuda',
    terms: 'condiciones-de-servicio',
    privacy: 'politica-de-privacidad',
  },
  fr: {
    generator: 'generateur-de-factures-gratuit',
    dashboard: 'tableau-de-bord',
    history: 'historique-des-factures',
    guides: 'guides-de-facturation',
    help: 'aide-facturation',
    terms: 'conditions-d-utilisation',
    privacy: 'politique-de-confidentialite',
  },
  de: {
    generator: 'kostenloser-rechnungsgenerator',
    dashboard: 'dashboard',
    history: 'rechnungsverlauf',
    guides: 'rechnungsleitfaeden',
    help: 'hilfe-center',
    terms: 'nutzungsbedingungen',
    privacy: 'datenschutzerklaerung',
  },
  ur: {
    generator: 'muft-invoice-generator',
    dashboard: 'dashboard',
    history: 'invoices-ki-taareekh',
    guides: 'invoices-rahnuma',
    help: 'invoices-madad',
    terms: 'shara-it-e-khidmat',
    privacy: 'raazdari-ki-policy',
  },
  ar: {
    generator: 'muwalid-fawateer-majani',
    dashboard: 'dashboard',
    history: 'sijil-al-fawatire',
    guides: 'dalil-al-fawatire',
    help: 'musaa-adat-al-fawatire',
    terms: 'shurut-al-khidmah',
    privacy: 'siyasat-al-khususiyah',
  },
  zh: {
    generator: 'mianfei-fapiao-shengchengqi',
    dashboard: 'dashboard',
    history: 'fapiao-lishi',
    guides: 'kaipiao-zhinan',
    help: 'bangzhu-zhongxin',
    terms: 'fuwu-tiaokuan',
    privacy: 'yinsi-zhengce',
  },
  hi: {
    generator: 'muft-invoice-generator',
    dashboard: 'dashboard',
    history: 'invoice-itihaas',
    guides: 'invoice-maargdarshika',
    help: 'invoice-sahaayata',
    terms: 'seva-ki-shartein',
    privacy: 'gopaneeyata-niti',
  },
  pt: {
    generator: 'gerador-de-faturas-gratuito',
    dashboard: 'painel',
    history: 'historico-de-faturas',
    guides: 'guias-de-faturacao',
    help: 'ajuda-faturacao',
    terms: 'termos-de-servico',
    privacy: 'politica-de-privacidade',
  },
  ru: {
    generator: 'besplatnyy-generator-schetov',
    dashboard: 'dashboard',
    history: 'istoriya-schetov',
    guides: 'rukovodstva-po-schetam',
    help: 'pomoshch-po-schetam',
    terms: 'usloviya-ispolzovaniya',
    privacy: 'politica-konfidencialnosti',
  },
  ja: {
    generator: 'muryo-seikyusho-sakusei',
    dashboard: 'dashboard',
    history: 'seikyusho-rireki',
    guides: 'seikyusho-gaido',
    help: 'seikyusho-herupu',
    terms: 'riyo-kiyaku',
    privacy: 'puraibashi-porishi',
  },
  it: {
    generator: 'generatore-di-fatture-gratuito',
    dashboard: 'cruscotto',
    history: 'cronologia-fatture',
    guides: 'guide-fatturazione',
    help: 'assistenza-fatturazione',
    terms: 'termini-di-servizio',
    privacy: 'politica-sulla-privacy',
  },
  nl: {
    generator: 'gratis-factuur-generator',
    dashboard: 'dashboard',
    history: 'factuurhistorie',
    guides: 'factuurgidsen',
    help: 'factuurhulp',
    terms: 'gebruiksvoorwaarden',
    privacy: 'privacybeleid',
  },
  pl: {
    generator: 'darmowy-generator-faktur',
    dashboard: 'panel',
    history: 'historia-faktur',
    guides: 'poradniki-fakturowania',
    help: 'pomoc-faktury',
    terms: 'warunki-uslug',
    privacy: 'polityka-prywatnosci',
  },
  tr: {
    generator: 'ucretsiz-fatura-olusturucu',
    dashboard: 'panel',
    history: 'fatura-gecmisi',
    guides: 'fatura-rehberleri',
    help: 'fatura-yardim',
    terms: 'hizmet-kosullari',
    privacy: 'gizlilik-politikasi',
  },
  id: {
    generator: 'pembuat-faktur-gratis',
    dashboard: 'dashboard',
    history: 'riwayat-faktur',
    guides: 'panduan-faktur',
    help: 'bantuan-faktur',
    terms: 'ketentuan-layanan',
    privacy: 'kebijakan-privasi',
  },
  ko: {
    generator: 'muryo-segyungseo-saengseonggi',
    dashboard: 'dashboard',
    history: 'inboiseu-nyeoksa',
    guides: 'inboiseu-gaideu',
    help: 'inboiseu-doma-mal',
    terms: 'iyong-yakgwan',
    privacy: 'gaein-jeongbo-bangchim',
  },
  vi: {
    generator: 'trinh-tao-hoa-don-mien-phi',
    dashboard: 'dashboard',
    history: 'lich-su-hoa-don',
    guides: 'huong-dan-hoa-don',
    help: 'ho-tro-hoa-don',
    terms: 'dieu-khoan-dich-vu',
    privacy: 'chinh-sach-bao-mat',
  },
  sv: {
    generator: 'gratis-fakturamall-generator',
    dashboard: 'panel',
    history: 'fakturahi-storik',
    guides: 'faktureringsguider',
    help: 'faktureringshjalp',
    terms: 'anvandarvillkor',
    privacy: 'integritetspolicy',
  },
  bn: {
    generator: 'muft-invoice-generator',
    dashboard: 'dashboard',
    history: 'invoice-itihas',
    guides: 'invoice-guide',
    help: 'invoice-sahajjo',
    terms: 'sheba-shorto',
    privacy: 'goponiyota-niti',
  },
  uk: {
    generator: 'vystavyty-rakhunok-onlayn',
    dashboard: 'panely-keruvannya',
    history: 'istoriya-rakhunkiv',
    guides: 'instruktsiyi-z-oplaty',
    help: 'dopomoha',
    terms: 'umovy-vykorystannya',
    privacy: 'polityka-konfidentsiynosti',
  },
};

export const defaultLocale = 'en';

type PageType = 'landing' | 'generator' | 'dashboard' | 'history' | 'guides' | 'help' | 'terms' | 'privacy';

// Helper to find page type by slug under a specific locale context
export function getPageTypeFromSlug(locale: string, slug: string): PageType | null {
  const slugs = localizedSlugs[locale];
  if (!slugs) return null;
  if (slug === slugs.generator) return 'generator';
  if (slug === slugs.dashboard) return 'dashboard';
  if (slug === slugs.history) return 'history';
  if (slug === slugs.guides) return 'guides';
  if (slug === slugs.help) return 'help';
  if (slug === slugs.terms) return 'terms';
  if (slug === slugs.privacy) return 'privacy';
  return null;
}

// Helper to get localized url
export function getLocalizedUrl(locale: string, pageType: PageType): string {
  const isDefault = locale === defaultLocale;
  const prefix = isDefault ? '' : `/${locale}`;

  if (pageType === 'landing') {
    return isDefault ? '/' : `/${locale}`;
  }

  const slugInfo = localizedSlugs[locale] || localizedSlugs[defaultLocale];
  return `${prefix}/${slugInfo[pageType]}`;
}

export const localizedGuideNav: Record<string, string> = {
  en: "Guides",
  es: "Guías",
  fr: "Guides",
  de: "Ratgeber",
  ur: "رہنما خطوط",
  ar: "الإرشادات",
  zh: "指南",
  hi: "मार्गदर्शिका",
  pt: "Guias",
  ru: "Руководства",
  ja: "ガイド",
  it: "Guide",
  nl: "Gidsen",
  pl: "Poradniki",
  tr: "Kılavuzlar",
  id: "Panduan",
  ko: "가이드",
  vi: "Hướng dẫn",
  sv: "Guider",
  bn: "গাইড",
  uk: "Інструкції",
};

// Client-side static registry for localized article slugs
export const articleSlugsMap: Record<string, Record<string, string>> = {
  en: {
    'create-invoice': 'create-invoice',
    'invoice-taxes': 'invoice-taxes',
    'invoice-estimate': 'invoice-estimate',
    'proforma-invoice': 'proforma-invoice',
    'invoice-payment': 'invoice-payment',
  },
  es: {
    'create-invoice': 'crear-factura',
    'invoice-taxes': 'impuestos-factura',
    'invoice-estimate': 'presupuesto-factura',
    'proforma-invoice': 'factura-proforma',
    'invoice-payment': 'pago-factura',
  },
  uk: {
    'create-invoice': 'stvoryty-invoys',
    'invoice-taxes': 'podatky-rakhunok',
    'invoice-estimate': 'rakhunok-koshtorys',
    'proforma-invoice': 'proforma-rakhunok',
    'invoice-payment': 'oplata-rakhunku',
  },
};

export function getLocalizedArticleSlug(locale: string, key: string): string {
  const mapped = articleSlugsMap[locale]?.[key];
  if (mapped) return mapped;
  return articleSlugsMap.en[key] || key;
}
