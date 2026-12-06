# Deterministic Rubik's Cube Solver

Entry for make.fun's **Build the best Rubik's Cube solver, 6 December 2026** program bounty. `node main.ts` reconstructs the bundled cubejs-derived modules, then reads each facelet state at `/input/<id>/cube.txt`, performs fixed-budget deterministic two-phase search and writes `/output/<id>/solution.txt`.

The Git snapshot is self-contained; it uses only Node built-ins and no network. Source modules are compressed losslessly in `*.mjs.gz.b64`, with original MIT license and attribution in `THIRD_PARTY_LICENSE` and `NOTICE`.
