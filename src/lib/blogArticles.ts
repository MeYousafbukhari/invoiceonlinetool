export interface BlogSection {
  heading: string;
  body: string;
}

export interface BlogArticle {
  key: string; // The core English key identifier, e.g. 'create-invoice'
  slug: string; // The URL slug used (localized per language index)
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  date: string;
  author: string;
  sections: BlogSection[];
}

// Slugs mapping for the 5 articles per locale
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
