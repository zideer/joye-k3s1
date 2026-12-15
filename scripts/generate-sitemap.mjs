import { readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chapters } from '../src/data/chapters.js';

const base = 'https://zideer.github.io/joye-k3s1';
const storiesDir = path.resolve('src/data/stories');
const files = (await readdir(storiesDir)).filter((file) => /^\d{2}\.js$/.test(file)).sort();

const stories = [];
for (const file of files) {
  const module = await import(pathToFileURL(path.join(storiesDir, file)).href);
  stories.push(module.default);
}

const latestDate = stories.map((story) => story.date).sort().at(-1);
const escape = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const urls = [
  { loc: `${base}/`, priority: '1.0', changefreq: 'weekly', lastmod: latestDate },
  { loc: `${base}/#/stories`, priority: '0.9', changefreq: 'weekly', lastmod: latestDate },
  { loc: `${base}/#/characters`, priority: '0.7', changefreq: 'monthly', lastmod: latestDate },
  { loc: `${base}/#/culture`, priority: '0.7', changefreq: 'monthly', lastmod: latestDate },
  { loc: `${base}/#/doudou`, priority: '0.7', changefreq: 'monthly', lastmod: latestDate },
  { loc: `${base}/#/about`, priority: '0.6', changefreq: 'monthly', lastmod: latestDate },
  ...chapters.map((chapter) => ({
    loc: `${base}/#/chapters/${chapter.id}`,
    priority: '0.8',
    changefreq: 'monthly',
    lastmod: stories
      .filter((story) => story.chapter === chapter.id)
      .map((story) => story.date)
      .sort()
      .at(-1)
  })),
  ...stories.map((story) => ({
    loc: `${base}/#/stories/${story.id}`,
    priority: '0.7',
    changefreq: 'yearly',
    lastmod: story.date
  }))
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `  <url>
    <loc>${escape(url.loc)}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

await writeFile('public/sitemap.xml', xml, 'utf8');
console.log(`sitemap.xml generated with ${urls.length} URLs`);
