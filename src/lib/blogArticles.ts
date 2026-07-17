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
