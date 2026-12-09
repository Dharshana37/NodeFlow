# NodeFlow Roadmap

## Month 1 (Weeks 1–4): Simulation Core, Concept Labs & Calculators → `v0.1.0`

- **W1:** Discrete-event simulation engine (seeded RNG, event queue, metrics collector) and Token Bucket Rate Limiter lab end-to-end.
- **W2:** Load Balancer lab (Round Robin, Least Connections, Weighted, IP Hash), LRU & LFU cache labs, unit test harness.
- **W3:** Consistent Hashing lab (virtual nodes), Back-of-Envelope Capacity Calculators.
- **W4:** Sharding & Replication labs, shared lab layout, GitHub Pages deployment, **`v0.1.0`** release.

## Month 2 (Weeks 5–8): Architecture Canvas & Failure Injection → `v0.2.0`

- **W5:** Accessible SVG Canvas (drag, wire, zoom, pan, snap-to-grid, undo/redo, minimap, save/load JSON, shareable URL).
- **W6:** Wire canvas components to the simulation engine, animated request dots, live metrics dock with sparklines.
- **W7:** Failure injection (kill node, latency, packet drop, traffic spike), event log & request replay, scenario presets.
- **W8:** Message queues, pub-sub, circuit breakers, retries, first 5 case studies, **`v0.2.0`** release.

## Month 3 (Weeks 9–13): Grader, Exports, Migration & Launch → `v1.0.0`

- **W9:** Guided case-study mode with side checklist and rule-based grader; 10 more case studies.
- **W10:** Final 5 case studies (20 total), contextual trade-off cards, export to Mermaid & Docker Compose, accessibility audit.
- **W11:** Phase 2 migration to TypeScript + Vite + React + React Flow (leaves-first, `src/sim/` stays framework-free).
- **W12:** Web Worker simulation offloading, optional Node API, `Dockerfile` + `docker-compose.yml`, Playwright E2E, Lighthouse CI.
- **W13:** Hosted docs, demo video, **`v1.0.0`** release, SWoC report.

## Future Scope (Post-`v1.0.0`)

Tracked as open `future-scope` issues (`v1.1`, `v2`, `v3`, `ongoing`):

- **v1.1:** Chaos engineering mode, C4/UML export + Mermaid import, embeddable blog/course mode.
- **v2:** CRDT real-time canvas collaboration, GitHub/Docker Compose/K8s importer, Terraform/K8s export, cloud cost estimator, distributed systems & DB internals labs (Raft, Paxos, MVCC, B-tree vs LSM), AI design reviewer, mock interview mode.
- **v3 / Ongoing:** Real endpoint load-test agent, security/GDPR overlays, custom component plugin marketplace, domain case-study packs.
