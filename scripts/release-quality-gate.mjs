import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { URL } from 'node:url';
import { gzipSync } from 'node:zlib';

const MAX_GZIP_JS_BYTES = 90 * 1024;
const distDir = path.join(globalThis.process.cwd(), 'dist');

const requiredRoutes = [
  'index.html',
  'es/index.html',
  'en/index.html',
  'es/resume/index.html',
  'en/resume/index.html',
  'es/projects/index.html',
  'en/projects/index.html',
  'robots.txt',
  'sitemap-index.xml',
];

const site = 'https://icordero.dev';
const pathsExcludedFromSitemap = ['/es/', '/404/'];
const pathsRequiredInSitemap = ['/', '/en/', '/es/resume/', '/en/resume/', '/es/projects/', '/en/projects/'];

async function listFiles(dirPath) {
  const entries = await readdir(dirPath, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry) => {
      const fullPath = path.join(dirPath, entry.name);

      if (entry.isDirectory()) {
        return listFiles(fullPath);
      }

      return [fullPath];
    }),
  );

  return files.flat();
}

for (const route of requiredRoutes) {
  const filePath = path.join(distDir, route);
  await stat(filePath);
}

const robots = await readFile(path.join(distDir, 'robots.txt'), 'utf-8');

if (!robots.includes(`Sitemap: ${site}/sitemap-index.xml`)) {
  throw new Error('robots.txt does not point to the sitemap index.');
}

const sitemapIndex = await readFile(path.join(distDir, 'sitemap-index.xml'), 'utf-8');
const sitemapFiles = [...sitemapIndex.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname.slice(1));
const sitemapContents = await Promise.all(sitemapFiles.map((file) => readFile(path.join(distDir, file), 'utf-8')));
const sitemapPaths = new Set(
  sitemapContents.flatMap((content) => [...content.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname)),
);

for (const requiredPath of pathsRequiredInSitemap) {
  if (!sitemapPaths.has(requiredPath)) {
    throw new Error(`Sitemap is missing ${requiredPath}.`);
  }
}

for (const excludedPath of pathsExcludedFromSitemap) {
  if (sitemapPaths.has(excludedPath)) {
    throw new Error(`Sitemap must not list ${excludedPath}.`);
  }
}

const allFiles = await listFiles(distDir);
const javascriptFiles = allFiles.filter((filePath) => filePath.endsWith('.js'));

for (const jsFile of javascriptFiles) {
  const content = await readFile(jsFile);
  const gzipSize = gzipSync(content).byteLength;

  if (gzipSize > MAX_GZIP_JS_BYTES) {
    throw new Error(`JS budget exceeded for ${path.relative(distDir, jsFile)} (${gzipSize} bytes gz).`);
  }
}

const budgetMessage = javascriptFiles.length === 0 ? 'No JS assets emitted.' : `${javascriptFiles.length} JS asset(s) within budget.`;
globalThis.console.log(`Release quality gate passed. ${budgetMessage} Sitemap lists ${sitemapPaths.size} pages.`);
