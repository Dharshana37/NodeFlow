# NodeFlow Architecture Overview

NodeFlow combines two interactive learning layers on top of one shared simulation core:

1. **Concept Labs (`src/labs/`):** Focused single-mechanism sandboxes (rate limiters, consistent hashing, cache eviction, load balancers, sharding, replication).
2. **Architecture Canvas (`src/canvas/`):** Drag-and-drop node graph wired into the discrete-event simulator with live metrics (`p50`, `p95`, `p99`, RPS, error rate, queue depth, cache hit ratio), failure injection, case-study grading, and exports (Mermaid, Docker Compose, JSON, PNG).

---

## Key Architectural Rules

### 1. Framework-Free Simulation Core (`src/sim/`)

- `src/sim/` contains **zero DOM imports** (`window`, `document`, `localStorage`) and **zero non-deterministic calls** (`Math.random()`, `Date.now()`).
- All randomness uses a deterministic seeded PRNG (`ctx.rng()`) so every simulation run is 100% reproducible in Node unit tests and browsers.
- Because `src/sim/` is pure JavaScript, Phase 2 (TypeScript + Vite + React + React Flow) and Phase 3 (Web Workers + Docker) reuse the exact same logic without rewriting it.

### 2. One Contribution = One Isolated File

- Components live in `src/sim/components/<id>.js`.
- Concept Labs live in `src/labs/<slug>/`.
- Case Studies live in `cases/<slug>.json`.
- Calculators live in `calculators/`.

### 3. Phase Evolution

- **Phase 1 (Weeks 1–10):** Vanilla HTML, CSS, JavaScript ES modules (zero build step), deployed to GitHub Pages.
- **Phase 2 (Week 11):** Migrate UI & Canvas to TypeScript + Vite + React + React Flow (`src/sim/` remains framework-free).
- **Phase 3 (Weeks 12–13):** Web Worker offloading, optional Node batch API, multi-stage `Dockerfile` + `docker-compose.yml`, Playwright E2E, Lighthouse CI.
