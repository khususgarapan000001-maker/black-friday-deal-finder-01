// Deal Evidence Desk hand-in program: copies the static site and its
// screenshots into the output directory and writes the dossier the
// grader recomputes from those same files. Node standard library only.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildDossier } from './vendor/makefun-frontend.ts';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const repoDir = import.meta.dirname;

// Start from a clean slate so a re-run can never leave stale files
// behind: two runs over the same repository write identical bytes.
mkdirSync(outputDir, { recursive: true });
for (const name of ['app', 'screenshots', 'dossier.json']) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}
cpSync(join(repoDir, 'app'), join(outputDir, 'app'), { recursive: true });
cpSync(join(repoDir, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });

const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
