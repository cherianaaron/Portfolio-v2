// Runs after every build. Fails the deploy if any published image still carries
// EXIF, XMP or IPTC data, which is where cameras store GPS coordinates.
import { readdir } from 'node:fs/promises';
import { extname, join } from 'node:path';
import sharp from 'sharp';

const published = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif', '.tif', '.tiff']);
const accepted = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif']);

async function files(dir) {
  const entries = await readdir(dir, { recursive: true, withFileTypes: true });
  return entries.filter((e) => e.isFile()).map((e) => join(e.parentPath, e.name));
}

const leaks = [];
let checked = 0;
for (const file of await files('dist')) {
  if (!published.has(extname(file).toLowerCase())) continue;
  const { exif, xmp, iptc } = await sharp(file).metadata();
  checked += 1;
  if (exif || xmp || iptc) leaks.push(file);
}

for (const folder of ['photos', 'art']) {
  for (const file of await files(folder)) {
    const ext = extname(file).toLowerCase();
    if (accepted.has(ext) || ext === '.md') continue;
    console.warn(`Skipped ${file}: export it as JPEG, PNG, WebP or AVIF to show it on the site.`);
  }
}

if (leaks.length > 0) {
  console.error(`Published images still contain camera metadata:\n${leaks.join('\n')}`);
  process.exit(1);
}
console.log(`Checked ${checked} published images: no EXIF, XMP or IPTC metadata.`);
