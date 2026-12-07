#!/usr/bin/env node
/**
 * Serhat YAZICI Portfolio — Automated SEO Audit & Sitemap Updater
 * Run anytime after updating projects/content:
 *   node scripts/seo-update.mjs
 */

import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const htmlPath = path.join(root, 'index.html');
const sitemapPath = path.join(root, 'sitemap.xml');

const html = fs.readFileSync(htmlPath, 'utf8');
const today = new Date().toISOString().slice(0, 10);

console.log('=== SEO Health Audit ===');

// 1. Check Title
const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
const title = titleMatch ? titleMatch[1].trim() : '';
console.log(`Title (${title.length} chars): ${title.length >= 30 && title.length <= 75 ? 'OK' : 'CHECK'} -> "${title}"`);

// 2. Check Meta Description
const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
const desc = descMatch ? descMatch[1].trim() : '';
console.log(`Meta Description (${desc.length} chars): ${desc.length >= 110 && desc.length <= 170 ? 'OK' : 'CHECK'}`);

// 3. Check Canonical & OG & JSON-LD
const hasCanonical = /<link\s+rel="canonical"/i.test(html);
const hasOG = /property="og:title"/i.test(html) && /property="og:description"/i.test(html);
const jsonLdMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];

let jsonLdValid = false;
if (jsonLdMatches.length > 0) {
  try {
    JSON.parse(jsonLdMatches[0][1]);
    jsonLdValid = true;
  } catch (err) {
    console.error('JSON-LD Parse Error:', err.message);
  }
}

console.log(`Canonical: ${hasCanonical ? 'OK' : 'MISSING'}`);
console.log(`Open Graph: ${hasOG ? 'OK' : 'MISSING'}`);
console.log(`Schema.org JSON-LD: ${jsonLdValid ? 'VALID' : 'INVALID / MISSING'}`);

// 4. Check Images for alt attributes & broken local paths
const imgTags = [...html.matchAll(/<img\s+([^>]+)>/gi)];
let missingAlt = 0;
let brokenAssets = 0;

for (const match of imgTags) {
  const attrs = match[1];
  if (!/alt="/i.test(attrs)) missingAlt++;
  const srcMatch = attrs.match(/src="([^"]+)"/i);
  if (srcMatch && srcMatch[1] && !srcMatch[1].startsWith('http')) {
    const assetPath = path.join(root, decodeURIComponent(srcMatch[1]));
    if (!fs.existsSync(assetPath)) {
      brokenAssets++;
      console.warn('Missing local image:', srcMatch[1]);
    }
  }
}

console.log(`Images checked: ${imgTags.length} | Missing alt: ${missingAlt} | Broken local assets: ${brokenAssets}`);

// 5. Update sitemap.xml <lastmod> dates to today
if (fs.existsSync(sitemapPath)) {
  const sitemap = fs.readFileSync(sitemapPath, 'utf8');
  const updated = sitemap.replace(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g, `<lastmod>${today}</lastmod>`);
  fs.writeFileSync(sitemapPath, updated, 'utf8');
  console.log(`sitemap.xml <lastmod> updated to ${today}`);
}

console.log('=== Audit Complete ===');
