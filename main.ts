// Entry point for the black-friday-deal-finder-01 submission.
//
// What this script does, in plain terms: it takes the finished deal-finder
// site that lives in this repo (the static files under app/, plus the
// screenshots/ that prove it runs) and stages a copy of both into the output
// folder the grader looks at — /output inside the grading container, or
// whatever MAKEFUN_OUTPUT_DIR points at when you run it locally. It then
// asks the vendored make.fun library to write dossier.json next to them:
// the machine-readable summary of the entry (screenshots, first-load files
// and bytes, source listing) that the judge reads.
//
// The site itself is plain static files: app/index.html plus its CSS and
// data, no build step, no network calls at runtime, and every deal links
// out to the store where its price was checked. Nothing here fetches or
// rewrites deals — the data is already baked into app/ by the build.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// and preview the site itself with `node serve.ts`, then open
// http://localhost:8080.
//
// Do not edit vendor/makefun-frontend.ts: the scorer re-derives dossier.json
// with its own copy of that library, so the file on disk must be byte for
// byte what the library writes.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// Where the repo root is (the folder this file sits in) and where the
// staged output goes.
const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own caps, taken from the kit's reference/gate.json. Only
// text_max_bytes changes the dossier bytes; the rest make this script
// refuse an entry the scorer would refuse anyway (more than 4 screenshots,
// a screenshot over 256 KiB, more than 993 files/directories in app/, or
// app/ over 16 MiB — app/ counts alongside /output's own 1000-entry cap,
// its screenshots/ and dossier.json).
const DOSSIER_TEXT_MAX_BYTES = 163840;
const MAX_SCREENSHOTS = 4;
const MAX_SCREENSHOT_BYTES = 262144;
const APP_MAX_FILES = 993;
const APP_MAX_BYTES = 16777216;

function fail(message: string): never {
  throw new Error(`main.ts: ${message}`);
}

// Check the inputs before copying anything, so a broken repo fails here
// with a readable message instead of halfway through a copy. Returns how
// many screenshots were found, so the final summary can report it.
function checkInputs(): number {
  const appDir = join(repoRoot, 'app');
  const entryPage = join(appDir, 'index.html');
  if (!existsSync(entryPage)) {
    fail(`app/index.html is missing — the site cannot be staged without it (looked in ${appDir}).`);
  }
  const shotsDir = join(repoRoot, 'screenshots');
  if (!existsSync(shotsDir)) {
    fail(`screenshots/ is missing — the entry needs 3 or 4 screenshots of the running site (looked in ${shotsDir}).`);
  }
  const shots = readdirSync(shotsDir).filter((name) => !name.startsWith('.'));
  if (shots.length < 3 || shots.length > MAX_SCREENSHOTS) {
    fail(`screenshots/ holds ${shots.length} file(s); the entry needs 3 or 4.`);
  }
  for (const shot of shots) {
    const size = statSync(join(shotsDir, shot)).size;
    if (size > MAX_SCREENSHOT_BYTES) {
      fail(`screenshot ${shot} is ${size} bytes, over the 256 KiB limit (${MAX_SCREENSHOT_BYTES} bytes).`);
    }
  }
  return shots.length;
}

function stageSite(): void {
  mkdirSync(outputDir, { recursive: true });
  cpSync(join(repoRoot, 'app'), join(outputDir, 'app'), { recursive: true });
  mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
  cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}

function writeSummary(shotCount: number): void {
  const dossierPath = join(outputDir, 'dossier.json');
  writeFileSync(
    dossierPath,
    buildDossier(outputDir, {
      text_max_bytes: DOSSIER_TEXT_MAX_BYTES,
      screenshots: { max: MAX_SCREENSHOTS, max_bytes: MAX_SCREENSHOT_BYTES },
      app_max_files: APP_MAX_FILES,
      app_max_bytes: APP_MAX_BYTES,
    }),
  );
  const written = statSync(dossierPath).size;
  console.log(`Staged app/ and ${shotCount} screenshot(s) into ${outputDir} and wrote dossier.json (${written} bytes).`);
}

const shotCount = checkInputs();
stageSite();
writeSummary(shotCount);
