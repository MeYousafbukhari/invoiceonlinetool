export interface LocalizedSlug {
  generator: string;
  dashboard: string;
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
];

export const localizedSlugs: Record<string, LocalizedSlug> = {
  en: { generator: 'free-invoice-generator', dashboard: 'dashboard' },
  es: { generator: 'generador-de-facturas-gratis', dashboard: 'panel-de-control' },
  fr: { generator: 'generateur-de-factures-gratuit', dashboard: 'tableau-de-bord' },
  de: { generator: 'kostenloser-rechnungsgenerator', dashboard: 'dashboard' },
  ur: { generator: 'muft-invoice-generator', dashboard: 'dashboard' },
  ar: { generator: 'muwalid-fawateer-majani', dashboard: 'dashboard' },
  zh: { generator: 'mianfei-fapiao-shengchengqi', dashboard: 'dashboard' },
  hi: { generator: 'muft-invoice-generator', dashboard: 'dashboard' },
  pt: { generator: 'gerador-de-faturas-gratuito', dashboard: 'painel' },
  ru: { generator: 'besplatnyy-generator-schetov', dashboard: 'dashboard' },
  ja: { generator: 'muryo-seikyusho-sakusei', dashboard: 'dashboard' },
  it: { generator: 'generatore-di-fatture-gratuito', dashboard: 'cruscotto' },
  nl: { generator: 'gratis-factuur-generator', dashboard: 'dashboard' },
  pl: { generator: 'darmowy-generator-faktur', dashboard: 'panel' },
  tr: { generator: 'ucretsiz-fatura-olusturucu', dashboard: 'panel' },
  id: { generator: 'pembuat-faktur-gratis', dashboard: 'dashboard' },
  ko: { generator: 'muryo-segyungseo-saengseonggi', dashboard: 'dashboard' },
  vi: { generator: 'trinh-tao-hoa-don-mien-phi', dashboard: 'dashboard' },
  sv: { generator: 'gratis-fakturamall-generator', dashboard: 'panel' },
  bn: { generator: 'muft-invoice-generator', dashboard: 'dashboard' },
};

export const defaultLocale = 'en';

// Helper to find locale by slug
export function getLocaleAndPageFromSlug(slug: string): { locale: string; pageType: 'generator' | 'dashboard' | null } {
  for (const [locale, slugs] of Object.entries(localizedSlugs)) {
    if (slug === slugs.generator) {
      return { locale, pageType: 'generator' };
    }
    if (slug === slugs.dashboard) {
      return { locale, pageType: 'dashboard' };
    }
  }
  return { locale: defaultLocale, pageType: null };
}

// Helper to get localized url
export function getLocalizedUrl(locale: string, pageType: 'landing' | 'generator' | 'dashboard'): string {
  const isDefault = locale === defaultLocale;
  const prefix = isDefault ? '' : `/${locale}`;

  if (pageType === 'landing') {
    return isDefault ? '/' : `/${locale}`;
  }

  const slugInfo = localizedSlugs[locale] || localizedSlugs[defaultLocale];
  return `${prefix}/${slugInfo[pageType]}`;
}
