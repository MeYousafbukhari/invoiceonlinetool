import fs from 'fs';
import path from 'path';
import { BlogArticle, articleSlugsMap } from './blogArticles';

// Custom Markdown parser that reads frontmatter and sections split by "### "
function parseMarkdownArticle(fileContent: string, key: string, slug: string): BlogArticle {
  const parts = fileContent.split('---');
  const frontmatterRaw = parts[1] || '';
  const bodyRaw = parts.slice(2).join('---') || '';

  // Parse Frontmatter
  const metadata: Record<string, string> = {};
  frontmatterRaw.split('\n').forEach(line => {
    const colonIndex = line.indexOf(':');
    if (colonIndex > -1) {
      const key = line.slice(0, colonIndex).trim();
      let value = line.slice(colonIndex + 1).trim();
      // Strip surrounding quotes
      if (value.startsWith('"') && value.endsWith('"')) {
        value = value.slice(1, -1);
      } else if (value.startsWith("'") && value.endsWith("'")) {
        value = value.slice(1, -1);
      }
      metadata[key] = value;
    }
  });

  // Parse Sections by "### " header markers
  const sectionParts = bodyRaw.split('###').filter(p => p.trim());
  const sections = sectionParts.map(part => {
    const lines = part.split('\n');
    const heading = lines[0].trim();
    const body = lines.slice(1).join('\n').trim();
    return { heading, body };
  });

  return {
    key,
    slug: metadata.slug || slug,
    title: metadata.title || '',
    metaTitle: metadata.metaTitle || '',
    metaDescription: metadata.metaDescription || '',
    category: metadata.category || '',
    date: metadata.date || '',
    author: metadata.author || 'InvoiceOnlineTool Editorial',
    sections
  };
}

// Find core key from localized slug
function getCoreKeyFromSlug(locale: string, slug: string): string | null {
  const slugsMap = articleSlugsMap[locale] || articleSlugsMap.en;
  for (const [key, val] of Object.entries(slugsMap)) {
    if (val === slug) {
      return key;
    }
  }
  return null;
}

// Read and parse an article by language and localized slug
export function getArticleBySlug(lang: string, slug: string): BlogArticle | null {
  const key = getCoreKeyFromSlug(lang, slug);
  if (!key) return null;

  const contentDir = path.join(process.cwd(), 'src/content/blog');
  let filePath = path.join(contentDir, lang, `${key}.md`);

  // Fallback to English folder if localized folder or file does not exist
  if (!fs.existsSync(filePath)) {
    filePath = path.join(contentDir, 'en', `${key}.md`);
  }

  if (!fs.existsSync(filePath)) {
    return null;
  }

  try {
    const fileContent = fs.readFileSync(filePath, 'utf8');
    // Important: we pass the localized slug to ensure the article object carries the localized path segment
    const localizedSlug = (articleSlugsMap[lang] || articleSlugsMap.en)[key] || key;
    return parseMarkdownArticle(fileContent, key, localizedSlug);
  } catch (error) {
    console.error(`Error reading article file at ${filePath}:`, error);
    return null;
  }
}

// Fetch all articles for a language
export function getAllArticles(lang: string): BlogArticle[] {
  const articlesList: BlogArticle[] = [];
  const coreKeys = Object.keys(articleSlugsMap.en);

  for (const key of coreKeys) {
    const localizedSlug = (articleSlugsMap[lang] || articleSlugsMap.en)[key] || key;
    const article = getArticleBySlug(lang, localizedSlug);
    if (article) {
      articlesList.push(article);
    }
  }

  return articlesList;
}
