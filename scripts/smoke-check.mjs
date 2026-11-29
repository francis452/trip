import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

// Check the actual exported pages and referenced assets, including regressions
// where malformed photo paths previously passed the content schema.
const root = path.resolve('out');
const content = JSON.parse(fs.readFileSync('src/content/generated/attractions.json', 'utf8'));
let references = 0;
for (const attraction of content) {
  const file = path.join(root, 'attractions', attraction.slug, 'index.html');
  const html = fs.readFileSync(file, 'utf8');
  assert(html.includes(attraction.name), `${attraction.slug}: missing heading`);
  assert(html.includes('照片来源与授权'), `${attraction.slug}: missing attribution`);
  for (const image of [attraction.cover, ...attraction.gallery]) {
    assert(html.includes(image.src), `${attraction.slug}: missing photo in exported HTML`);
    const asset = path.join(root, image.src.slice(1));
    assert(fs.statSync(asset).size > 0, `Broken image: ${image.src}`);
    assert(image.credit.url.startsWith('https://commons.wikimedia.org/'), 'Missing original page');
    assert(image.credit.license, 'Missing license');
    references++;
  }
}
const home = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
for (const attraction of content) assert(home.includes(attraction.cover.src), 'Missing home cover');
assert(!home.includes('hero-wide.webp'), 'Home still uses illustration placeholder');
const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
for (const attraction of content) assert(sitemap.includes(`/attractions/${attraction.slug}/`));
console.log(`Export verified: ${content.length} guides, ${references} photograph references, home covers and sitemap.`);
