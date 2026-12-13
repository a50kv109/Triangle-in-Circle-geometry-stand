# Geometry Stand contributor notes

## Product boundary

This repository is the interactive application. Keep canvas, viewport, UI interaction, inspectors, tables, localization, and stand-session orchestration here. Mathematical geometry state, deterministic construction algorithms, PGS verification, and shared contracts come from the external `ai-geometry-skill` Git dependency pinned to an immutable commit SHA.

Do not add local TypeScript or Vite aliases that resolve `ai-geometry-skill` imports to repository source. Do not copy mathematical implementations from the Skill. Thin re-export modules may be retained to support existing Stand imports.

Keep GUARD-CANON-01, CP-4, CP-5.1, S1–S4, and GIEM Level C guarantees intact. GIEM and Skill kernel code belong to the Skill repository, not this application.

## Verification

Use Bun with the checked-in `bun.lock`: `bun install --frozen-lockfile`, `bun run lint`, `bun run test:all`, and `bun run build`. The standalone `test:gcm01` includes a fixed wall-clock gate and can be affected by CPU contention; do not change its threshold or hide failures.
