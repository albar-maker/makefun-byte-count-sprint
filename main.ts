// Deterministic Kociemba two-phase search. Fixed node budget per instance.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const ids = readdirSync(I).filter((id) => /^i\\d{3}$/.test(id)).sort();
if (ids.length !== 10) throw new Error(`expected 10 instances, found ${ids.length}`);
initTables();
for (const id of ids) {
  const text = readFileSync(join(I, id, 'cube.txt'), 'utf8').trim();
  const cube = Cube.fromFacelets(text);
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  const { moves } = solve(cube, { maxLength: 22, nodes: 4_000_000 });
  if (!moves) throw new Error(`${id}: no solution found within the fixed search budget`);
  const dir = join(O, id);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'solution.txt'), moves.map(moveName).join(' ') + '\n');
}
