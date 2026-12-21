// Ember Cay Run — hand-in program (Node 22+, standard library only).
//
// The playable game is the static page in game/index.html: a sunset
// archipelago, ten ember rings, a graded landing on runway 36, mouse
// and keyboard, zero network requests. This program packages it: copy
// game/ and screenshots/ beside this file into the output directory,
// then write dossier.json with the vendored make.fun library.
//
// Local check without the grader:
//   MAKEFUN_OUTPUT_DIR=/tmp/ember-out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// Caps from this round's kit (dossier_screenshots: max 4, 262144 bytes
// each); the single-page game sits far inside the file/byte budgets.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
  console.log(`ember-cay-run: dossier.json written under ${out}`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`ember-cay-run: dossier refused: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
