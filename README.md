# Triangle-in-Circle Geometry Stand

An interactive 2D Euclidean geometry laboratory for exploring triangle and circle constructions, measuring relationships, and comparing synchronized geometry views. The application combines a React canvas workspace with the deterministic geometry package from [AI Geometry Skill](https://github.com/a50kv109/-ai-geometry-skill-2).

## What it includes

- A draggable triangle-in-circle canvas with school construction tools and dynamic construction updates.
- Research and School modes for visual exploration and guided construction.
- Independent Plane 1 and Plane 2 workspaces, cloning, overlay comparison, and PGS-2D import/export.
- Cartesian, circular, and semantic visual layers with viewport pan, zoom, and AutoFit.
- Synchronized triangle and arc/chord tables, relation map, configuration view, object inventory, and entity inspector.
- Project save/load, undo/history, multilingual interface (English, Ukrainian, Russian), and semantic construction controls.

The geometry kernel is an external, SHA-pinned dependency. Stand owns presentation, viewport behavior, interaction, project UI, and stand-session orchestration. The Skill package owns canonical geometry state, construction solvers, PGS verification, and shared geometry contracts.

```mermaid
flowchart LR
  UI[Stand UI and Canvas] --> VIEW[Viewport, inspectors, tables, stand session]
  VIEW --> API[ai-geometry-skill/contracts]
  API --> CORE[Deterministic geometry and PGS core]
```

The dependency is pinned to `f5fcc31ad4ea4fe7767dbe840c98c099fa122167` in `package.json` and `bun.lock`. Stand contains only thin local re-export modules where the existing UI import structure expects a module boundary; those modules contain no geometry implementation.

## Requirements

- Git 2.30 or newer (Bun fetches the pinned Skill repository).
- Bun 1.4.5 or newer.
- A current browser with Canvas and ES modules support.

## Install and run

```bash
git clone https://github.com/a50kv109/Triangle-in-Circle-geometry-stand.git
cd Triangle-in-Circle-geometry-stand
bun install --frozen-lockfile
bun run dev
```

Open the local URL printed by Vite (normally `http://localhost:3000`). To build and serve the production bundle:

```bash
bun run build
bun run preview
```

## Development checks

```bash
bun run lint
bun run test:all
```

`bun run test:gcm01` runs the separate GCM-01 functional/performance suite. Its fixed 1,000 ms wall-clock assertion for 500 projections can be sensitive to CPU contention; failures remain visible and the threshold is unchanged. It is not part of the default CI chain for that reason.

GitHub Actions runs frozen dependency installation, TypeScript checking, the Stand regression suite, and the production build for pushes and pull requests.

## Architecture

- `src/App.tsx`, `src/components/`, `src/i18n/`, and `src/presentation/` provide the interactive application.
- `src/engines/viewport/`, `src/engines/project/`, `src/engines/semantic/`, and the Stand research/session modules implement presentation and interaction behavior.
- `src/engines/` re-export boundary files expose the external Skill contract package to legacy Stand consumers; mathematical implementations live in the Skill repository.
- `ai-geometry-skill/contracts` provides the shared geometry types, deterministic construction operations, configuration projection, and PGS-2D functions.

## License

This repository includes the existing [MIT License](LICENSE).
