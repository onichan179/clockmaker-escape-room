// THE CLOCKMAKER'S LAST HOUR — escape room (Node 22, standard library only).
// The game is the static game/ folder beside this file: one offline
// index.html, no network requests, keyboard + mouse. One room in a
// single frame, three locks (desk drawer, wall-safe dial, triple-
// locked door with keypad), clues hidden in plain sight (a clock
// stopped at 7:14, a painting of three stars, digits that only glow
// with the lamp off), and an inventory of everything you find.
// This program hands it in: it copies game/ and screenshots/ to the
// output directory and writes dossier.json with the vendored make.fun
// library, so the judge reads the same summary the kit defines.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Caps the scorer enforces: at most 4 screenshots of 256 KiB, the
// dossier text budget, and the game/ tree limits.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`CLOCKMAKER: dossier written (${dossier.length} bytes) to ${out}`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`CLOCKMAKER: dossier refused: ${err.message}`);
  process.exitCode = 1;
}
