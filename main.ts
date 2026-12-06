// Deterministic Kociemba two-phase search. Fixed node budget per instance.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
const here = new URL('.', import.meta.url);
for (const name of ['cube', 'twophase']) {
  const compact = readFileSync(new URL(`${name}.mjs.gz.b64`, here), 'utf8').trim();
  writeFileSync(new URL(`${name}.mjs`, here), gunzipSync(Buffer.from(compact, 'base64')));
}
const { Cube, moveName } = await import('./cube.mjs');
const { initTables, solve } = await import('./twophase.mjs');
const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const ids = readdirSync(I).filter((id) => /^i\d{3}$/.test(id)).sort();
if (ids.length !== 10) throw new Error(`expected 10 instances, found ${ids.length}`);
initTables();
for (const id of ids) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (!cube) throw new Error(`${id}/cube.txt names no cube`);
  const { moves } = solve(cube, { maxLength: 22, nodes: 4_000_000 });
  if (!moves) throw new Error(`${id}: no solution found within the fixed search budget`);
  const dir = join(O, id); mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'solution.txt'), moves.map(moveName).join(' ') + '\n');
}
