# Changelog

## 1.0.0 — 2026-12-30

- Initial release: EDIDC/EDIDS (+ optional WE20 summary) offline triage.
- Status semantics table (inbound/outbound) with category, retry safety, owner.
- Root-cause clustering by normalised status-text signature; ranking by count,
  SLA breach, critical message type, age, duplicate risk.
- Duplicate-posting risk detection via reference column; stuck-in-collect
  detection cross-checked with partner-profile mode.
- Aging buckets, per-message-type SLA (optional business calendar), error
  rates, owner action list, BD87 batch plan with reasoned exclusions.
- Snapshot diff (`--previous`), stable hashed anonymiser, MD/HTML/JSON
  evidence with SHA-256 input hashes, CI exit codes.
