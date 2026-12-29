# Contributing

Thanks for helping. Ground rules:

- **Fictional fixtures only.** Never commit real partner numbers, user names,
  DOCNUMs from a live system, or employer/client data. Anonymise or invent.
- **Offline and read-only.** No SAP connection, no RFC, no reprocessing code —
  ever. The BD87 output stays a plan for a human.
- **Zero runtime dependencies.** Dev dependencies only (TypeScript, @types/node).
- **Deterministic.** Anything time-based must flow through `--as-of` / `asOfMs`.
- Unknown status codes are flagged, never guessed. Retry-safety changes need a
  rationale in the PR and a test.

## Workflow

```bash
npm install
npm test          # build + node --test test/*.test.mjs
npm run example   # regenerate examples/sample-report.*
```

Add tests for behaviour changes; keep the sample fixture verdict
`CRITICAL-BACKLOG` and the clean fixture `HEALTHY`, or explain the change.
