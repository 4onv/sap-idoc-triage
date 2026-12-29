# Design notes

Pipeline: loader (CSV/JSON, SHA-256 per input) -> enrichment (status semantics,
age/SLA, stuck, signature) -> duplicate detection -> clustering -> ranking ->
actions/batch plan -> verdict -> MD/HTML/JSON rendering. Pure functions over a
`Dataset`; the CLI is a thin wrapper. Determinism: all sorting is explicit and
time enters only via `asOfMs`.

Key choices:

- **Signature normalisation over ML**: auditable, explainable in a report,
  no model, no egress. Quoted values/dates/doc numbers/ids are stripped.
- **Conservative retry safety**: when receiver/application state is unknowable
  offline (52 partial posting, 23 retransmission, 61/25 tolerated syntax
  errors), the answer is UNKNOWN, not a guess.
- **Degraded mode is explicit**: missing EDIDS yields INCOMPLETE, not a
  confident-looking report built on status codes alone.
- **Plan, never execute**: exclusions carry reasons so a reviewer can audit
  why each IDoc is or is not in a proposed BD87 batch.
