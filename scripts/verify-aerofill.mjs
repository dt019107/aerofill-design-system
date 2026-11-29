import { execSync } from 'node:child_process';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const checks = [];

function record(name, passed, detail) {
  checks.push({ name, passed, detail });
  const tag = passed ? 'PASS' : 'FAIL';
  console.log(`[${tag}] ${name}: ${detail}`);
}

try {
  execSync('npx tsc -b', { stdio: 'pipe' });
  record('TypeScript check (tsc -b)', true, '0 errors');
} catch (err) {
  record('TypeScript check (tsc -b)', false, err.stderr?.toString() || err.message);
}

try {
  execSync('npx vite build', { stdio: 'pipe' });
  record('Production build (vite build)', true, 'dist/ generated');
} catch (err) {
  record('Production build (vite build)', false, err.stderr?.toString() || err.message);
}

const distHtmlPath = join(root, 'dist', 'index.html');
if (existsSync(distHtmlPath)) {
  const html = readFileSync(distHtmlPath, 'utf8');
  const hasRelativeAssets = html.includes('./assets/');
  record('dist/index.html relative base', hasRelativeAssets, hasRelativeAssets ? 'uses ./assets/' : 'missing ./assets/ relative path');
} else {
  record('dist/index.html exists', false, 'file not found');
}

const requiredAssets = [
  'about-portrait.png',
  'avatar-3d.png',
  'cabin-aisle.png',
  'cover-tarmac.png',
  'demand-panorama.png',
  'ghost-fleet-terminal.png',
  'logo-airindia.png',
  'logo-akasa.png',
  'logo-indigo.png',
  'logo-spicejet.png',
  'market-scale-airport.png',
  'problem-collage.png',
  'seat-window-cutout.png',
  'traveller-cutout.png',
  'wing-sunset.png',
];

const missingOrEmpty = requiredAssets.filter((file) => {
  const p = join(root, 'public', 'assets', file);
  return !existsSync(p) || statSync(p).size === 0;
});

record(
  'Public visual assets (15 PNGs)',
  missingOrEmpty.length === 0,
  missingOrEmpty.length === 0 ? '15/15 non-empty' : `missing/empty: ${missingOrEmpty.join(', ')}`
);

const workflowExists = existsSync(join(root, '.github', 'workflows', 'deploy.yml'));
record('GitHub Pages workflow', workflowExists, workflowExists ? '.github/workflows/deploy.yml present' : 'missing');

const failed = checks.filter((c) => !c.passed);
if (failed.length > 0) {
  console.error(`\nVERDICT: FAIL -- ${failed.length} check(s) failed`);
  process.exit(1);
}

console.log('\nVERDICT: PASS');
