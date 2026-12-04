// Checks that the server's allowed categories (functions/_lib/page.js) match the categories in js/data.js.
// If they differ, staff get "Please choose a valid category" when saving a page in the missing category.
// Run: node scripts/check-categories.mjs   (exit code 1 on mismatch)
import fs from 'node:fs';
import vm from 'node:vm';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'js/data.js'), 'utf8') + ';this.__d = SITE_DATA;', ctx);
const site = ctx.__d.categories.map(c => c.id);
const { CATEGORIES } = await import(pathToFileURL(path.join(root, 'functions/_lib/page.js')).href);

const missing = site.filter(id => !CATEGORIES.includes(id));
const extra = CATEGORIES.filter(id => !site.includes(id));
if (missing.length || extra.length) {
  if (missing.length) console.error('In js/data.js but not allowed by the server:', missing.join(', '));
  if (extra.length) console.error('Allowed by the server but not in js/data.js:', extra.join(', '));
  console.error('Fix the CATEGORIES list in functions/_lib/page.js.');
  process.exit(1);
}
console.log('OK: server categories match js/data.js (' + site.length + ')');
