import fs from 'fs';
import path from 'path';
import { BlogArticle } from './blogArticles';

// In-memory cache to prevent redundant filesystem reads
const articlesCache: Record<string, BlogArticle[]> = {};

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
      const keyName = line.slice(0, colonIndex).trim();
      let value = line.slice(colonIndex + 1).trim();
      // Strip surrounding quotes
      if (value.startsWith('"') && value.endsWith('"')) {
        value = value.slice(1, -1);
      } else if (value.startsWith("'") && value.endsWith("'")) {
        value = value.slice(1, -1);
      }
      metadata[keyName] = value;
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

// Fetch all articles for a language by scanning the 'en' folder for core files
export function getAllArticles(lang: string): BlogArticle[] {
  // If cache exists, return it immediately to speed up build
  if (articlesCache[lang]) {
    return articlesCache[lang];
  }

  const contentDir = path.join(process.cwd(), 'src/content/blog');
  const englishDir = path.join(contentDir, 'en');
  
  if (!fs.existsSync(englishDir)) {
    return [];
  }

  const articlesList: BlogArticle[] = [];

  try {
    // Read all files in the English folder to establish the core list of articles
    const files = fs.readdirSync(englishDir);
    const mdFiles = files.filter(file => file.endsWith('.md'));

    for (const file of mdFiles) {
      const key = file.replace('.md', '');
      const article = getArticleByKey(lang, key);
      if (article) {
        articlesList.push(article);
      }
    }
  } catch (error) {
    console.error('Error scanning blog directory:', error);
  }

  articlesCache[lang] = articlesList;
  return articlesList;
}

// Read and parse an article by language and core key
export function getArticleByKey(lang: string, key: string): BlogArticle | null {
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
    
    // Determine localized slug: we parse the frontmatter to find the slug if it exists,
    // otherwise fallback to the core key
    let localizedSlug = key;
    const parts = fileContent.split('---');
    const frontmatterRaw = parts[1] || '';
    
    frontmatterRaw.split('\n').forEach(line => {
      const colonIndex = line.indexOf(':');
      if (colonIndex > -1) {
        const name = line.slice(0, colonIndex).trim();
        if (name === 'slug') {
          let value = line.slice(colonIndex + 1).trim();
          if (value.startsWith('"') && value.endsWith('"')) {
            value = value.slice(1, -1);
          } else if (value.startsWith("'") && value.endsWith("'")) {
            value = value.slice(1, -1);
          }
          localizedSlug = value;
        }
      }
    });

    return parseMarkdownArticle(fileContent, key, localizedSlug);
  } catch (error) {
    console.error(`Error reading article file for key ${key}:`, error);
    return null;
  }
}

// Read and parse an article by language and localized slug
export function getArticleBySlug(lang: string, slug: string): BlogArticle | null {
  const decodedSlug = decodeURIComponent(slug);
  const articles = getAllArticles(lang);
  const match = articles.find(article => article.slug === decodedSlug);
  if (match) {
    return match;
  }

  // Fallback check: if requested slug doesn't match localized slug, see if it matches English slug
  if (lang !== 'en') {
    const englishArticles = getAllArticles('en');
    const englishMatch = englishArticles.find(article => article.slug === decodedSlug);
    if (englishMatch) {
      return getArticleByKey(lang, englishMatch.key);
    }
  }

  return null;
}
