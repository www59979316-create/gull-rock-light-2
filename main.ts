// Gull Rock Light — hand-in program (Node, standard library only).
//
// The game itself is the static site in game/ beside this file: plain files, no build
// step, nothing fetched. This program delivers it the way the grader expects: it copies
// game/ and screenshots/ into the output directory and writes dossier.json there with
// the vendored make.fun library, so the dossier on disk is exactly the bytes the
// library produces from those two folders.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts     # locally; /output is the default
//
// Play it instead with:  node serve.ts      # then http://localhost:8080

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const entryDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The caps the scorer grades against (see the kit's gate description): keep them in
// step with the platform, so a local run refuses whatever the grader would refuse.
const CAPS: DossierCaps = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 262_144 },
  game_max_files: 993,
  game_max_bytes: 50_331_648,
  game_path_max_bytes: 1000,
};

mkdirSync(outputDir, { recursive: true });
cpSync(join(entryDir, 'game'), join(outputDir, 'game'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(join(entryDir, 'screenshots'))) {
  cpSync(join(entryDir, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}

try {
  writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, CAPS));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  // The grader does not show us its console, so a refusal has to be readable here,
  // in a local run, before anything is submitted.
  console.error(`main.ts: dossier.json was not written — ${err.message}`);
  process.exitCode = 1;
}
