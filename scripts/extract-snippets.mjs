// Extrait tous les snippets Python depuis src/data/pythonContent.js
// et les convertit en deux formats :
//  - data/pythonSnippets.ts  (Snippet[] aplati, typé)
//  - src/snippets/python.json (format snippets natif VSCode)
//
// Gère deux formats source :
//  A) Snippet simple : { id, title, code: '...' }
//  B) Snippet multi-cellules : { id, title, cells: [{ title, code, markdown? }, ...] }
//     → émet une entrée par cellule ayant du code
//  Les snippets purement théoriques (markdown only, sans code ni cells) sont ignorés.
//
// Usage : node scripts/extract-snippets.mjs
// (à lancer depuis la racine du dossier memocode-vscode-ext/)

import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const SOURCE = resolve(ROOT, '..', 'src', 'data', 'pythonContent.js');

// Import dynamique du fichier source (ESM)
const { pythonContent } = await import(`file://${SOURCE.replace(/\\/g, '/')}`);

// Slugify : "1. Paramètres Complets" → "1-parametres-complets"
function slugify(s) {
    return String(s)
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '') // retire les accents combinants
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

function isNonEmptyString(v) {
    return typeof v === 'string' && v.trim().length > 0;
}

// --- 1) Aplatir les snippets en conservant theme/category ---
const flat = [];
let skippedTheory = 0;

for (const theme of pythonContent.themes ?? []) {
    for (const cat of theme.categories ?? []) {
        for (const sn of cat.snippets ?? []) {
            const baseTags = Array.isArray(sn.tags) ? sn.tags : [];
            const baseLevel = sn.level ?? 'beginner';
            const baseDesc = sn.description ?? '';

            // Format B : multi-cellules
            if (Array.isArray(sn.cells) && sn.cells.length > 0) {
                let cellIdx = 0;
                for (const cell of sn.cells) {
                    cellIdx += 1;
                    if (!isNonEmptyString(cell.code)) {
                        // Cellule purement théorique (markdown only) → skip
                        continue;
                    }
                    const cellTitle = cell.title ?? `Partie ${cellIdx}`;
                    flat.push({
                        id: `${sn.id}-${slugify(cellTitle)}`,
                        title: `${sn.title} — ${cellTitle}`,
                        description: baseDesc,
                        level: baseLevel,
                        tags: baseTags,
                        theme: theme.title,
                        category: cat.title,
                        code: cell.code,
                    });
                }
                continue;
            }

            // Format A : code direct
            if (isNonEmptyString(sn.code)) {
                flat.push({
                    id: sn.id,
                    title: sn.title,
                    description: baseDesc,
                    level: baseLevel,
                    tags: baseTags,
                    theme: theme.title,
                    category: cat.title,
                    code: sn.code,
                });
                continue;
            }

            // Snippet purement théorique (markdown only) → skip
            skippedTheory += 1;
        }
    }
}

// --- Stats ---
const stats = {
    themes: pythonContent.themes?.length ?? 0,
    categories: (pythonContent.themes ?? []).reduce((acc, t) => acc + (t.categories?.length ?? 0), 0),
    snippets: flat.length,
    skippedTheory,
};
const byTheme = {};
for (const sn of flat) {
    byTheme[sn.theme] = (byTheme[sn.theme] || 0) + 1;
}

// --- 2) Génération data/pythonSnippets.ts ---
const tsHeader = `// AUTO-GÉNÉRÉ depuis src/data/pythonContent.js — ne pas éditer à la main.
// Régénérer avec : node scripts/extract-snippets.mjs

export interface Snippet {
    id: string;
    title: string;
    description: string;
    level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
    tags: string[];
    theme: string;
    category: string;
    code: string;
}

export const pythonSnippets: Snippet[] = `;

const tsBody = JSON.stringify(flat, null, 4);
writeFileSync(resolve(ROOT, 'data', 'pythonSnippets.ts'), tsHeader + tsBody + ';\n', 'utf8');

// --- 3) Génération src/snippets/python.json (format VSCode natif) ---
const vscodeSnippets = {};
const usedKeys = new Set();
const usedPrefixes = new Set();
for (const sn of flat) {
    // Dédoublonnage du label affiché
    let key = sn.title;
    let suffix = 1;
    while (usedKeys.has(key)) {
        suffix += 1;
        key = `${sn.title} (${sn.theme} ${suffix})`;
    }
    usedKeys.add(key);

    // Dédoublonnage du préfixe (au cas où deux IDs slugifiés collideraient)
    let prefix = `memo-${sn.id}`;
    let pSuffix = 1;
    while (usedPrefixes.has(prefix)) {
        pSuffix += 1;
        prefix = `memo-${sn.id}-${pSuffix}`;
    }
    usedPrefixes.add(prefix);

    vscodeSnippets[key] = {
        prefix,
        body: sn.code.split('\n'),
        description: `${sn.title} — ${sn.theme} (${sn.level})`,
    };
}
mkdirSync(resolve(ROOT, 'src', 'snippets'), { recursive: true });
writeFileSync(
    resolve(ROOT, 'src', 'snippets', 'python.json'),
    JSON.stringify(vscodeSnippets, null, 2) + '\n',
    'utf8'
);

// --- 4) Stats finales ---
console.log('=== Extraction terminée ===');
console.log(`Thèmes              : ${stats.themes}`);
console.log(`Catégories          : ${stats.categories}`);
console.log(`Snippets extraits   : ${stats.snippets}`);
console.log(`Théoriques ignorés  : ${stats.skippedTheory}`);
console.log('');
console.log('Répartition par thème :');
for (const [theme, count] of Object.entries(byTheme)) {
    console.log(`  - ${theme.padEnd(30)} ${count}`);
}

process.stdout.write('\n__STATS__' + JSON.stringify({ ...stats, byTheme }) + '__END__\n');
