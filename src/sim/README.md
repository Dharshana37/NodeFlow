# `src/sim/`

This folder holds the **pure, framework-free discrete-event simulation core**:

- `engine.js` — virtual clock, min-heap event queue, seeded PRNG, and step runner
- `metrics.js` — latency percentiles (`p50`, `p95`, `p99`), throughput (RPS), error rate, queue depth, cache hit ratio
- `failures.js` — failure injectors (kill node, inject latency, packet drop, traffic spike)
- `grader.js` — rule-based case-study topology & metric evaluator

**Strict rule:** Zero DOM (`window`, `document`, `localStorage`) and zero `Math.random()` / `Date.now()` calls inside `src/sim/`. Read [docs/architecture.md](../../docs/architecture.md) and [docs/how-to-contribute-a-module.md](../../docs/how-to-contribute-a-module.md).
