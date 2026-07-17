import os
import re
import ssl
import json
import time
import html
import urllib.request
import urllib.parse
import unicodedata
from concurrent.futures import ThreadPoolExecutor, as_completed

# 18 target languages to generate files for
target_locales = [
    {'code': 'fr', 'api_code': 'fr'},
    {'code': 'de', 'api_code': 'de'},
    {'code': 'ur', 'api_code': 'ur'},
    {'code': 'ar', 'api_code': 'ar'},
    {'code': 'zh', 'api_code': 'zh-CN'},
    {'code': 'hi', 'api_code': 'hi'},
    {'code': 'pt', 'api_code': 'pt'},
    {'code': 'ru', 'api_code': 'ru'},
    {'code': 'ja', 'api_code': 'ja'},
    {'code': 'it', 'api_code': 'it'},
    {'code': 'nl', 'api_code': 'nl'},
    {'code': 'pl', 'api_code': 'pl'},
    {'code': 'tr', 'api_code': 'tr'},
    {'code': 'id', 'api_code': 'id'},
    {'code': 'ko', 'api_code': 'ko'},
    {'code': 'vi', 'api_code': 'vi'},
    {'code': 'sv', 'api_code': 'sv'},
    {'code': 'bn', 'api_code': 'bn'}
]

content_dir = '/Users/apple/Desktop/Development/Products/FreeInvoice/src/content/blog'
en_dir = os.path.join(content_dir, 'en')
ssl_context = ssl._create_unverified_context()

def translate_text(text, target_lang):
    """
    Translates text using the high-rate-limit Google Translate Mobile web client endpoint.
    """
    if not text.strip():
        return ""
        
    google_url = f"https://translate.google.com/m?hl=en&sl=en&tl={target_lang}&q=" + urllib.parse.quote(text)
    req = urllib.request.Request(
        google_url, 
        headers={'User-Agent': 'Mozilla/5.0 (Linux; Android 10; SM-G973F) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Mobile Safari/537.36'}
    )
    
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=12, context=ssl_context) as response:
                html_content = response.read().decode('utf-8')
                match = re.search(r'<div[^>]*class=["\']result-container["\'][^>]*>(.*?)</div>', html_content, re.S)
                if match:
                    res_val = html.unescape(match.group(1).strip())
                    if res_val:
                        return res_val
        except Exception as e:
            time.sleep(1.0)
            
    # Fallback to original text if translation fails completely
    return text

def slugify(text):
    text = text.lower().strip()
    cleaned = []
    for char in text:
        cat = unicodedata.category(char)
        if cat.startswith('L') or cat.startswith('N') or cat.startswith('M') or char == '-':
            cleaned.append(char)
        elif char.isspace() or char == '_':
            cleaned.append('-')
    res = ''.join(cleaned)
    res = re.sub(r'-+', '-', res)
    return res.strip('-')

def parse_markdown(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    parts = content.split('---')
    frontmatter_raw = parts[1] if len(parts) > 1 else ''
    body_raw = parts[2] if len(parts) > 2 else ''
    
    metadata = {}
    for line in frontmatter_raw.split('\n'):
        if ':' in line:
            k, v = line.split(':', 1)
            k = k.strip()
            v = v.strip().strip('"').strip("'")
            metadata[k] = v
            
    sections = []
    section_parts = body_raw.split('###')
    for part in section_parts:
        part = part.strip()
        if not part:
            continue
        lines = part.split('\n')
        heading = lines[0].strip()
        body = '\n'.join(lines[1:]).strip()
        sections.append({'heading': heading, 'body': body})
        
    return metadata, sections

def translate_single_locale(lang_info, filename, metadata, sections):
    lang_code = lang_info['code']
    api_code = lang_info['api_code']
    
    dest_dir = os.path.join(content_dir, lang_code)
    os.makedirs(dest_dir, exist_ok=True)
    dest_filepath = os.path.join(dest_dir, filename)
    
    print(f"  Starting translation for {lang_code}/{filename}...", flush=True)
    
    # Translate metadata
    t_title = translate_text(metadata.get('title', ''), api_code)
    t_metaTitle = translate_text(metadata.get('metaTitle', ''), api_code)
    t_metaDescription = translate_text(metadata.get('metaDescription', ''), api_code)
    t_category = translate_text(metadata.get('category', ''), api_code)
    t_slug = slugify(translate_text(metadata.get('slug', ''), api_code))
    
    # Translate body
    t_sections = []
    for sec in sections:
        t_heading = translate_text(sec['heading'], api_code)
        t_body = translate_text(sec['body'], api_code)
        t_sections.append({'heading': t_heading, 'body': t_body})
        time.sleep(0.05)
        
    # Write file
    md_content = f"""---
title: "{t_title}"
metaTitle: "{t_metaTitle}"
metaDescription: "{t_metaDescription}"
category: "{t_category}"
date: "{metadata.get('date', 'July 17, 2026')}"
slug: "{t_slug}"
author: "{metadata.get('author', 'InvoiceOnlineTool Editorial')}"
---

"""
    for sec in t_sections:
        md_content += f"### {sec['heading']}\n{sec['body']}\n\n"
        
    with open(dest_filepath, 'w', encoding='utf-8') as f:
        f.write(md_content.strip() + "\n")
        
    return f"  [SUCCESS] Saved translated file: {lang_code}/{filename}"

def translate_and_save():
    en_files = [f for f in os.listdir(en_dir) if f.endswith('.md')]
    
    for filename in en_files:
        en_filepath = os.path.join(en_dir, filename)
        print(f"Processing: {filename}", flush=True)
        
        metadata, sections = parse_markdown(en_filepath)
        
        # Concurrently process translations for 18 languages using ThreadPoolExecutor
        # 5 parallel workers is ideal for Google Mobile parser to avoid rate limits
        with ThreadPoolExecutor(max_workers=5) as executor:
            futures = [
                executor.submit(translate_single_locale, lang_info, filename, metadata, sections)
                for lang_info in target_locales
            ]
            
            for future in as_completed(futures):
                try:
                    result = future.result()
                    print(result, flush=True)
                except Exception as e:
                    print(f"  Error in locale thread: {e}", flush=True)
                    
        print(f"Finished processing {filename} for all locales.", flush=True)
        time.sleep(2.0)

if __name__ == '__main__':
    translate_and_save()
