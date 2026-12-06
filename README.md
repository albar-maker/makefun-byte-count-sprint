# Deterministic Rubik's Cube Solver

Entry for make.fun's **Build the best Rubik's Cube solver, 6 December 2026** program bounty. The program reads each 54-sticker facelet state at `/input/<id>/cube.txt`, uses the kit's Kociemba two-phase tables with a fixed deterministic node budget to search for a solution, and writes `/output/<id>/solution.txt`.

The repository is self-contained, uses only Node built-ins, and does not access the network or code outside this repository. The cube model and two-phase search are the make.fun kit's MIT-licensed cubejs-derived source; attribution and license are included.

## Run

```sh
node main.ts
```
