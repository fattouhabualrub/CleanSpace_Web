#!/usr/bin/env node
// Assemble catalog.json + tr/<code>.json (index-aligned) into
// src/app/services/i18n-translations.ts. Run: node scripts/i18n/build.js
const fs = require('fs');
const path = require('path');

const HERE = __dirname;
const catalog = JSON.parse(fs.readFileSync(path.join(HERE, 'catalog.json'), 'utf8'));

// Stable, human-friendly language order (ar & en are authored inline, not here).
const codes = [
  'de', 'es', 'fr', 'it', 'nl', 'pl', 'pt-BR', 'ru', 'tr', 'id', 'vi',
  'hi', 'ja', 'ko', 'zh-Hans', 'zh-Hant', 'fa', 'ur', 'ckb',
];

const out = {};
for (const code of codes) {
  const tr = JSON.parse(fs.readFileSync(path.join(HERE, 'tr', `${code}.json`), 'utf8'));
  if (tr.length > catalog.length) throw new Error(`${code}: ${tr.length} > ${catalog.length} strings`);
  const map = {};
  catalog.forEach((en, i) => {
    // A shorter legacy locale intentionally falls back to English for newer keys.
    if (typeof tr[i] === 'string' && tr[i].length) map[en] = tr[i];
  });
  out[code] = map;
}

// One file per language, so a visitor downloads only their own language's dictionary (≈ 1/19th),
// plus a tiny loader map that lazy-imports the right one.
const DIR = path.resolve(HERE, '../../src/app/services/i18n-dict');
fs.mkdirSync(DIR, { recursive: true });
for (const f of fs.readdirSync(DIR)) if (f.endsWith('.ts')) fs.unlinkSync(path.join(DIR, f));
const banner = `// AUTO-GENERATED — do not edit by hand. Run \`node scripts/i18n/build.js\` to regenerate.\n`;
for (const code of codes) {
  fs.writeFileSync(path.join(DIR, `${code}.ts`),
    banner + `// { <English source string>: <${code} translation> } — missing keys fall back to English.\n` +
    `const dict: Record<string, string> = ${JSON.stringify(out[code], null, 1)};\nexport default dict;\n`);
}
const loaders = codes.map((c) => `  '${c}': () => import('./i18n-dict/${c}').then((m) => m.default),`).join('\n');
fs.writeFileSync(path.resolve(HERE, '../../src/app/services/i18n-dicts.ts'),
  banner + `// Lazy loader per language (${codes.length} languages; ${catalog.length} catalog strings).\n` +
  `export const DICTS: Record<string, () => Promise<Record<string, string>>> = {\n${loaders}\n};\n`);
const old = path.resolve(HERE, '../../src/app/services/i18n-translations.ts');
if (fs.existsSync(old)) fs.unlinkSync(old);
console.log(`Wrote src/app/services/i18n-dict/*.ts + i18n-dicts.ts — ${codes.length} langs; ${catalog.length} catalog strings`);
