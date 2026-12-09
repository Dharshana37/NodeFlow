# Security Policy

## Scope & Sandbox Guarantees

NodeFlow Phase 1 runs entirely in the browser using static HTML, CSS, and vanilla JavaScript ES modules.

- **No OS command execution:** Simulation components and concept labs run in-memory in JavaScript with zero shell or backend execution.
- **No unvalidated dynamic code execution:** Do not introduce `eval()`, `new Function()`, or unsanitized `innerHTML` rendering of user-supplied strings.
- **Deterministic simulation:** Keep `src/sim/` pure and free of network calls, DOM access, or `Math.random()`.

## Reporting a Vulnerability

If you discover a security issue (such as XSS in the canvas/JSON importer, unsafe YAML/Mermaid export injection, or CI workflow token exposure):

1. **Do not** open a public GitHub issue with exploit details.
2. Report privately via **GitHub Security Advisories** on `MeridionLabs/NodeFlow` (Security tab -> Report a vulnerability) or contact the MeridionLabs maintainers directly.
3. Include steps to reproduce, affected files, and any suggested mitigation.

We aim to acknowledge reports within 48 hours and coordinate a fix before public disclosure.
