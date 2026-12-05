// Compound Interest — the entrypoint the grader runs (Node 22).
//
// The game is plain static files under game/ (game/index.html and its ES
// modules, no library, no network request). This program hands it in: it
// copies game/ and screenshots/ from beside this file to /output and writes
// /output/dossier.json, the summary the judge reads, with the vendored
// make.fun library (vendor/makefun-game.ts).
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  buildDossier,
  DossierError,
  type DossierCaps,
} from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), {
    recursive: true,
  });
}

// The gate's own caps (reference/gate.json): game/ is at most 993 files and
// 48 MiB with index.html at most 1 MiB, screenshots/ holds at most 4 images
// of at most 256 KiB, and the dossier text is capped at 160 KiB.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
  // Report what was handed in, so a local run shows the entry at a glance.
  const gameFiles = walkFiles(join(out, "game"));
  const gameBytes = gameFiles.reduce((sum, f) => sum + statSync(f).size, 0);
  const shots = readdirSync(join(out, "screenshots")).filter(
    (n) => !n.startsWith("."),
  );
  console.log(
    `dossier written to ${join(out, "dossier.json")} ` +
      `(${gameFiles.length} game files, ${gameBytes} bytes; ${shots.length} screenshots)`,
  );
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}

// ---- helpers ------------------------------------------------------------

// Every regular file under `dir`, recursively, as absolute paths.
function walkFiles(dir: string): string[] {
  const found: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) found.push(...walkFiles(path));
    else if (entry.isFile()) found.push(path);
  }
  return found;
}
