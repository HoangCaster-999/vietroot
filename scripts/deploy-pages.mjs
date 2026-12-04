// Veröffentlicht NUR die fertige Website (dist/) auf GitHub Pages.
// Quellcode, PDF-Original, Rohbilder usw. werden nicht hochgeladen.
//
//   node scripts/deploy-pages.mjs
//
// Ablauf: build → dist in Temp-Ordner kopieren → Pfade „/…“ auf das
// Pages-Unterverzeichnis (/VietRootRes/) umschreiben → als einzelner Commit
// auf den Branch main des Pages-Repos pushen (überschreibt den alten Stand).
import { execSync } from 'node:child_process';
import { cpSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = 'https://github.com/HoangCaster-999/VietRootRes.git';
const BASE = '/VietRootRes'; // leer lassen ('') bei eigener Domain

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const run = (cmd, cwd = ROOT) => execSync(cmd, { cwd, stdio: 'inherit' });

run('node build.mjs');

const out = mkdtempSync(join(tmpdir(), 'vietroots-pages-'));
cpSync(join(ROOT, 'dist'), out, { recursive: true });

// Wurzel-relative Pfade (/assets/…, /speisekarte/…) um BASE ergänzen; //cdn… bleibt.
const rewrite = (s) =>
  s
    .replace(/(=\s*["'])\/(?!\/)/g, `$1${BASE}/`)
    .replace(/(url\(\s*["']?)\/(?!\/)/g, `$1${BASE}/`)
    .replace(/(content="\d+;\s*url=)\/(?!\/)/g, `$1${BASE}/`);

const walk = (dir) => {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (BASE && /\.(html|css)$/.test(f)) writeFileSync(p, rewrite(readFileSync(p, 'utf8')));
  }
};
walk(out);
writeFileSync(join(out, '.nojekyll'), '');

run('git init -q -b main', out);
run('git add -A', out);
run(`git commit -q -m "Deploy website ${new Date().toISOString().slice(0, 16)}"`, out);
run(`git push -f ${REPO} main`, out);
rmSync(out, { recursive: true, force: true });
console.log(`\n✓ Website veröffentlicht → https://hoangcaster-999.github.io${BASE}/`);
