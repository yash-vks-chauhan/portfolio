// Run after replacing the approved one-page public/resume.pdf. Requires Poppler and qpdf.
// The browser only needs the generated files. No PDF renderer or third-party viewer is shipped.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const pdf = 'public/resume.pdf';
const doc = JSON.parse(execFileSync('qpdf', ['--json', pdf], { encoding: 'utf8' }));
const object = (ref) => doc.qpdf[1]['obj:' + ref].value;
const page = object(doc.pages[0].object);
const [x, y, width, height] = page['/MediaBox'];
if (doc.pages.length !== 1 || x || y || page['/Rotate']) throw Error('Expected one unrotated résumé page');
const pct = (n, d) => Number((100 * n / d).toFixed(3));
const links = [];
for (const ref of page['/Annots'] ?? []) {
  const annotation = object(ref);
  const href = annotation['/A']?.['/URI']?.replace(/^u:/, '');
  if (!/^(https:\/\/|mailto:|tel:)/.test(href)) continue;
  const [left, bottom, right, top] = annotation['/Rect'];
  const region = [left, height - top, right - left, top - bottom].map((n) => String(Math.round(n * 4)));
  let label = execFileSync('pdftotext', ['-r', '288', '-x', region[0], '-y', region[1], '-W', region[2], '-H', region[3], pdf, '-'], { encoding: 'utf8' }).trim();
  if (label === 'GitHub') label = href.split('/').at(-1) + ' on GitHub';
  if (label === 'Live') label = new URL(href).hostname.split('.')[0].split('-')[0].replace(/^./, (c) => c.toUpperCase()) + ' demo';
  label = label.replace(/,$/, '');
  links.push({ href, label, left: pct(left, width), top: pct(height - top, height), width: pct(right - left, width), height: pct(top - bottom, height) });
}
const png = execFileSync('pdftoppm', ['-scale-to', '3200', '-singlefile', '-png', pdf], { maxBuffer: 8_000_000 });
const preview = await sharp(png).webp({ lossless: true, effort: 6 }).toFile('public/resume-preview.webp');
const text = execFileSync('pdftotext', ['-layout', pdf, '-'], { encoding: 'utf8' }).trim().replace(/ +/g, ' ');
const sha256 = createHash('sha256').update(readFileSync(pdf)).digest('hex');
writeFileSync('src/content/resume-preview.json', JSON.stringify({ sha256, text, links }, null, 2) + '\n');
console.log(preview.width, preview.height, links.map((l) => l.label.replace(/(\+91|\S+@).*/, 'contact')));
