# `src/sim/components/`

Each file in this folder implements **one isolated simulation component** (e.g., `loadbalancer.js`, `cache.js`, `db-primary.js`, `queue.js`, `cdn.js`, `service.js`, `rate-limiter.js`).

Every component exports `meta` and a factory function returning `{ onRequest(req, ctx) }` with zero DOM dependencies. See [docs/how-to-contribute-a-module.md](../../../docs/how-to-contribute-a-module.md) for the exact contract.
