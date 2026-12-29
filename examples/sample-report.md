# SAP IDoc Triage Report

- Tool: sap-idoc-triage 1.0.0 (offline; never connects to SAP, never reprocesses)
- As of: 2026-12-30T09:00:00Z
- **Verdict: CRITICAL-BACKLOG**
- IDocs: 39 (25 inbound, 14 outbound) · open 30 · errors 18 (46.2%) · posted 5 · final/edited 3 · unknown status 1
- Clusters: 16 · SLA breaches: 27 · stuck in collect/ready: 11 · duplicate-posting risks: 1 · oldest open: 144.8h (6.0d)

## Warnings

- 1 IDoc(s) carry a status code not in the semantics table — flagged UNKNOWN, never guessed.
- 1 duplicate-posting risk reference(s): same partner/message type/reference already posted in another IDoc.

## Root-cause clusters (ranked)

| # | Dir | Message | Status | Category | Count | Oldest | SLA | Breaches | Retry safety | Owner | Signature |
|---|---|---|---|---|---:|---|---:|---:|---|---|---|
| C001 | inbound | ORDERS * | 51 Application document not posted | application-error | 8 | 144.8h (6.0d) | 24h | 8 | FIX-DATA-FIRST | functional | material <val> does not exist in plant <n> for order <doc> |
| C002 | inbound | DESADV * | 64 IDoc ready to be transferred to application | ready | 6 | 75h (3.1d) | 24h | 6 | SAFE-REPROCESS | BASIS | idoc ready to be transferred to application |
| C003 | outbound | INVOIC * | 30 IDoc ready for dispatch (ALE) | collect | 5 | 69h (2.9d) | 48h | 5 | SAFE-REPROCESS | BASIS | idoc ready for dispatch ale |
| C004 | outbound | INVOIC * | 02 Error passing data to port | port-error | 4 | 91h (3.8d) | 48h | 4 | SAFE-REPROCESS | BASIS | error passing data to port <val> rfc destination unavailable |
| C005 | outbound | DELVRY * | 29 Error in ALE service | ale-error | 3 | 120h (5.0d) | 48h | 3 | FIX-CONFIG-FIRST | BASIS | no partner profile for partner <val> message type delvry |
| C006 | inbound | ORDERS * | 51 Application document not posted | application-error | 1 | 47.8h | 24h | 1 | DO-NOT-REPROCESS | functional | sales document <n> already exists for purchase order <val> |
| C007 | inbound | ORDERS * | 56 IDoc with errors added | ale-error | 2 | 22h | 24h | 0 | FIX-CONFIG-FIRST | receiver-config | partner profile not found for partner <val> |
| C008 | inbound | ORDERS * | 64 IDoc ready to be transferred to application | ready | 1 | 0.5h | 24h | 0 | SAFE-REPROCESS | BASIS | idoc ready to be transferred to application |
| C009 | inbound | ORDERS * | 53 Application document posted | posted | 2 | 48h (2.0d) | 24h | 0 | DO-NOT-REPROCESS | functional | application document <n> posted |
| C010 | inbound | PAYEXT * | 68 Error - no further processing | final | 1 | 241h (10.0d) | 24h | 0 | DO-NOT-REPROCESS | functional | error no further processing |
| C011 | inbound | DESADV * | 53 Application document posted | posted | 1 | 26h | 24h | 0 | DO-NOT-REPROCESS | functional | application document <n> posted |
| C012 | inbound | ORDERS * | 69 IDoc was edited | edited | 1 | 21h | 24h | 0 | DO-NOT-REPROCESS | functional | idoc was edited |
| C013 | inbound | ORDERS * | 70 Original of an IDoc which was edited | edited | 1 | 21.1h | 24h | 0 | DO-NOT-REPROCESS | functional | original of an idoc which was edited |
| C014 | inbound | ORDERS * | 99 Unknown status 99 | unknown | 1 | 20h | 24h | 0 | UNKNOWN | functional | custom status from enhancement |
| C015 | outbound | INVOIC * | 12 Dispatch OK | posted | 1 | 18h | 48h | 0 | DO-NOT-REPROCESS | BASIS | dispatch ok |
| C016 | outbound | DESADV * | 03 Data passed to port OK | posted | 1 | 2h | 24h | 0 | DO-NOT-REPROCESS | BASIS | data passed to port ok |

\* business-critical message type.

### C001 — inbound ORDERS status 51 (8)

- Signature: `material <val> does not exist in plant <n> for order <doc>`
- Example: "Material 'MAT-7000' does not exist in plant 1000 for order 450001230"
- Partners: CUST-1001 · oldest 2026-12-24T08:15:00Z · newest 2026-12-26T08:15:00Z
- Retry safety: **FIX-DATA-FIRST** — Reprocessing unchanged data reproduces the same application error.
- Action (functional): Fix the application/data error named in the status text, then reprocess
- DOCNUMs: 100000001, 100000002, 100000003, 100000004, 100000005, 100000006, 100000007, 100000008

### C002 — inbound DESADV status 64 (6)

- Signature: `idoc ready to be transferred to application`
- Example: "IDoc ready to be transferred to application"
- Partners: SUPP-2001 · oldest 2026-12-27T06:00:00Z · newest 2026-12-27T06:00:00Z
- Retry safety: **SAFE-REPROCESS** — Waiting for transfer; nothing posted yet.
- Action (BASIS): Transfer to application (BD87 / RBDAPP01 plan)
- DOCNUMs: 100000201, 100000202, 100000203, 100000204, 100000205, 100000206

### C003 — outbound INVOIC status 30 (5)

- Signature: `idoc ready for dispatch ale`
- Example: "IDoc ready for dispatch (ALE)"
- Partners: CUST-1001 · oldest 2026-12-27T12:00:00Z · newest 2026-12-27T12:00:00Z
- Retry safety: **SAFE-REPROCESS** — Waiting for dispatch; nothing sent yet.
- Action (BASIS): Dispatch (BD87 / RSEOUT00 plan); check collect setting in WE20
- DOCNUMs: 100000301, 100000302, 100000303, 100000304, 100000305

### C004 — outbound INVOIC status 02 (4)

- Signature: `error passing data to port <val> rfc destination unavailable`
- Example: "Error passing data to port 'EDI_PORT_0' RFC destination unavailable"
- Partners: CUST-1002 · oldest 2026-12-26T14:00:00Z · newest 2026-12-26T14:00:00Z
- Retry safety: **SAFE-REPROCESS** — Transient port/RFC failure is the common cause; verify port first.
- Action (BASIS): Check port/RFC destination health, then re-dispatch
- DOCNUMs: 100000311, 100000312, 100000313, 100000314

### C005 — outbound DELVRY status 29 (3)

- Signature: `no partner profile for partner <val> message type delvry`
- Example: "No partner profile for partner 'WHSE-3001' message type DELVRY"
- Partners: WHSE-3001 · oldest 2026-12-25T09:00:00Z · newest 2026-12-25T09:00:00Z
- Retry safety: **FIX-CONFIG-FIRST** — ALE/distribution error is configuration, not payload.
- Action (BASIS): Fix ALE distribution model / partner profile (WE20), then re-dispatch
- DOCNUMs: 100000401, 100000402, 100000403

### C006 — inbound ORDERS status 51 (1)

- Signature: `sales document <n> already exists for purchase order <val>`
- Example: "Sales document 120045 already exists for purchase order 'PO-9001'"
- Partners: CUST-1001 · oldest 2026-12-28T09:10:00Z · newest 2026-12-28T09:10:00Z
- Retry safety: **DO-NOT-REPROCESS** — Duplicate-posting risk: the same reference already posted in another IDoc.
- Action (functional): Fix the application/data error named in the status text, then reprocess
- Duplicate-risk DOCNUMs: 100000102
- DOCNUMs: 100000102

### C007 — inbound ORDERS status 56 (2)

- Signature: `partner profile not found for partner <val>`
- Example: "Partner profile not found for partner 'CUST-9999'"
- Partners: CUST-9999 · oldest 2026-12-29T11:00:00Z · newest 2026-12-29T11:00:00Z
- Retry safety: **FIX-CONFIG-FIRST** — Typically a missing/incorrect partner profile or process code.
- Action (receiver-config): Fix partner profile / process code (WE20) or ALE customising, then reprocess
- DOCNUMs: 100000501, 100000502

### C008 — inbound ORDERS status 64 (1)

- Signature: `idoc ready to be transferred to application`
- Example: "IDoc ready to be transferred to application"
- Partners: CUST-1002 · oldest 2026-12-30T08:30:00Z · newest 2026-12-30T08:30:00Z
- Retry safety: **SAFE-REPROCESS** — Waiting for transfer; nothing posted yet.
- Action (BASIS): Transfer to application (BD87 / RBDAPP01 plan)
- DOCNUMs: 100000701

### C009 — inbound ORDERS status 53 (2)

- Signature: `application document <n> posted`
- Example: "Application document 120045 posted"
- Partners: CUST-1001, CUST-1002 · oldest 2026-12-28T09:00:00Z · newest 2026-12-29T10:00:00Z
- Retry safety: **DO-NOT-REPROCESS** — Reprocessing would post the document a second time.
- Action (functional): None — already posted
- DOCNUMs: 100000101, 100000103

### C010 — inbound PAYEXT status 68 (1)

- Signature: `error no further processing`
- Example: "Error - no further processing"
- Partners: BANK-4001 · oldest 2026-12-20T08:00:00Z · newest 2026-12-20T08:00:00Z
- Retry safety: **DO-NOT-REPROCESS** — SAP marks this IDoc as not further processable.
- Action (functional): Final state. Create a corrected new IDoc via the sender if still needed
- DOCNUMs: 100000603

### C011 — inbound DESADV status 53 (1)

- Signature: `application document <n> posted`
- Example: "Application document 490001 posted"
- Partners: SUPP-2001 · oldest 2026-12-29T07:00:00Z · newest 2026-12-29T07:00:00Z
- Retry safety: **DO-NOT-REPROCESS** — Reprocessing would post the document a second time.
- Action (functional): None — already posted
- DOCNUMs: 100000210

### C012 — inbound ORDERS status 69 (1)

- Signature: `idoc was edited`
- Example: "IDoc was edited"
- Partners: CUST-1001 · oldest 2026-12-29T12:00:00Z · newest 2026-12-29T12:00:00Z
- Retry safety: **DO-NOT-REPROCESS** — Edited IDocs must not be blindly reprocessed alongside the original.
- Action (functional): Edited copy: verify against its original (70) before any use
- DOCNUMs: 100000601

### C013 — inbound ORDERS status 70 (1)

- Signature: `original of an idoc which was edited`
- Example: "Original of an IDoc which was edited"
- Partners: CUST-1001 · oldest 2026-12-29T11:55:00Z · newest 2026-12-29T11:55:00Z
- Retry safety: **DO-NOT-REPROCESS** — Reprocessing the original duplicates the edited copy.
- Action (functional): Original of an edited pair: process the edited copy only, if at all
- DOCNUMs: 100000602

### C014 — inbound ORDERS status 99 (1)

- Signature: `custom status from enhancement`
- Example: "Custom status from enhancement"
- Partners: CUST-1002 · oldest 2026-12-29T13:00:00Z · newest 2026-12-29T13:00:00Z
- Retry safety: **UNKNOWN** — Unknown status 99 for inbound — flagged, never guessed. Check WE02 status help.
- Action (functional): Identify the status in WE02 before any action
- DOCNUMs: 100000604

### C015 — outbound INVOIC status 12 (1)

- Signature: `dispatch ok`
- Example: "Dispatch OK"
- Partners: CUST-1001 · oldest 2026-12-29T15:00:00Z · newest 2026-12-29T15:00:00Z
- Retry safety: **DO-NOT-REPROCESS** — Re-dispatch would send the message again.
- Action (BASIS): None — dispatched
- DOCNUMs: 100000320

### C016 — outbound DESADV status 03 (1)

- Signature: `data passed to port ok`
- Example: "Data passed to port OK"
- Partners: CUST-1001 · oldest 2026-12-30T07:00:00Z · newest 2026-12-30T07:00:00Z
- Retry safety: **DO-NOT-REPROCESS** — Re-dispatch would send the message again.
- Action (BASIS): None — already handed to the port
- DOCNUMs: 100000702

## Aging of open IDocs

| Bucket | Count |
|---|---:|
| <4h | 1 |
| 4-24h | 2 |
| 1-3d | 6 |
| 3-7d | 21 |
| >7d | 0 |

## SLA breaches

| DOCNUM | Message | Dir | Status | Partner | Created | Age | SLA | Cluster |
|---|---|---|---|---|---|---:|---:|---|
| 100000001 | ORDERS | inbound | 51 | CUST-1001 | 2026-12-24T08:15:00Z | 144.8h (6.0d) | 24h | C001 |
| 100000004 | ORDERS | inbound | 51 | CUST-1001 | 2026-12-24T08:15:00Z | 144.8h (6.0d) | 24h | C001 |
| 100000007 | ORDERS | inbound | 51 | CUST-1001 | 2026-12-24T08:15:00Z | 144.8h (6.0d) | 24h | C001 |
| 100000002 | ORDERS | inbound | 51 | CUST-1001 | 2026-12-25T08:15:00Z | 120.8h (5.0d) | 24h | C001 |
| 100000005 | ORDERS | inbound | 51 | CUST-1001 | 2026-12-25T08:15:00Z | 120.8h (5.0d) | 24h | C001 |
| 100000008 | ORDERS | inbound | 51 | CUST-1001 | 2026-12-25T08:15:00Z | 120.8h (5.0d) | 24h | C001 |
| 100000401 | DELVRY | outbound | 29 | WHSE-3001 | 2026-12-25T09:00:00Z | 120h (5.0d) | 48h | C005 |
| 100000402 | DELVRY | outbound | 29 | WHSE-3001 | 2026-12-25T09:00:00Z | 120h (5.0d) | 48h | C005 |
| 100000403 | DELVRY | outbound | 29 | WHSE-3001 | 2026-12-25T09:00:00Z | 120h (5.0d) | 48h | C005 |
| 100000003 | ORDERS | inbound | 51 | CUST-1001 | 2026-12-26T08:15:00Z | 96.8h (4.0d) | 24h | C001 |
| 100000006 | ORDERS | inbound | 51 | CUST-1001 | 2026-12-26T08:15:00Z | 96.8h (4.0d) | 24h | C001 |
| 100000311 | INVOIC | outbound | 02 | CUST-1002 | 2026-12-26T14:00:00Z | 91h (3.8d) | 48h | C004 |
| 100000312 | INVOIC | outbound | 02 | CUST-1002 | 2026-12-26T14:00:00Z | 91h (3.8d) | 48h | C004 |
| 100000313 | INVOIC | outbound | 02 | CUST-1002 | 2026-12-26T14:00:00Z | 91h (3.8d) | 48h | C004 |
| 100000314 | INVOIC | outbound | 02 | CUST-1002 | 2026-12-26T14:00:00Z | 91h (3.8d) | 48h | C004 |
| 100000201 | DESADV | inbound | 64 | SUPP-2001 | 2026-12-27T06:00:00Z | 75h (3.1d) | 24h | C002 |
| 100000202 | DESADV | inbound | 64 | SUPP-2001 | 2026-12-27T06:00:00Z | 75h (3.1d) | 24h | C002 |
| 100000203 | DESADV | inbound | 64 | SUPP-2001 | 2026-12-27T06:00:00Z | 75h (3.1d) | 24h | C002 |
| 100000204 | DESADV | inbound | 64 | SUPP-2001 | 2026-12-27T06:00:00Z | 75h (3.1d) | 24h | C002 |
| 100000205 | DESADV | inbound | 64 | SUPP-2001 | 2026-12-27T06:00:00Z | 75h (3.1d) | 24h | C002 |
| 100000206 | DESADV | inbound | 64 | SUPP-2001 | 2026-12-27T06:00:00Z | 75h (3.1d) | 24h | C002 |
| 100000301 | INVOIC | outbound | 30 | CUST-1001 | 2026-12-27T12:00:00Z | 69h (2.9d) | 48h | C003 |
| 100000302 | INVOIC | outbound | 30 | CUST-1001 | 2026-12-27T12:00:00Z | 69h (2.9d) | 48h | C003 |
| 100000303 | INVOIC | outbound | 30 | CUST-1001 | 2026-12-27T12:00:00Z | 69h (2.9d) | 48h | C003 |
| 100000304 | INVOIC | outbound | 30 | CUST-1001 | 2026-12-27T12:00:00Z | 69h (2.9d) | 48h | C003 |
| 100000305 | INVOIC | outbound | 30 | CUST-1001 | 2026-12-27T12:00:00Z | 69h (2.9d) | 48h | C003 |
| 100000102 | ORDERS | inbound | 51 | CUST-1001 | 2026-12-28T09:10:00Z | 47.8h | 24h | C006 |

## Stuck in collect/ready (30/64)

- 100000201 DESADV status 64 partner SUPP-2001 age 75h (3.1d) profile=collect — Partner profile collects — batch/dispatch job may be missing or the collect setting was forgotten.
- 100000202 DESADV status 64 partner SUPP-2001 age 75h (3.1d) profile=collect — Partner profile collects — batch/dispatch job may be missing or the collect setting was forgotten.
- 100000203 DESADV status 64 partner SUPP-2001 age 75h (3.1d) profile=collect — Partner profile collects — batch/dispatch job may be missing or the collect setting was forgotten.
- 100000204 DESADV status 64 partner SUPP-2001 age 75h (3.1d) profile=collect — Partner profile collects — batch/dispatch job may be missing or the collect setting was forgotten.
- 100000205 DESADV status 64 partner SUPP-2001 age 75h (3.1d) profile=collect — Partner profile collects — batch/dispatch job may be missing or the collect setting was forgotten.
- 100000206 DESADV status 64 partner SUPP-2001 age 75h (3.1d) profile=collect — Partner profile collects — batch/dispatch job may be missing or the collect setting was forgotten.
- 100000301 INVOIC status 30 partner CUST-1001 age 69h (2.9d) profile=collect — Partner profile collects — batch/dispatch job may be missing or the collect setting was forgotten.
- 100000302 INVOIC status 30 partner CUST-1001 age 69h (2.9d) profile=collect — Partner profile collects — batch/dispatch job may be missing or the collect setting was forgotten.
- 100000303 INVOIC status 30 partner CUST-1001 age 69h (2.9d) profile=collect — Partner profile collects — batch/dispatch job may be missing or the collect setting was forgotten.
- 100000304 INVOIC status 30 partner CUST-1001 age 69h (2.9d) profile=collect — Partner profile collects — batch/dispatch job may be missing or the collect setting was forgotten.
- 100000305 INVOIC status 30 partner CUST-1001 age 69h (2.9d) profile=collect — Partner profile collects — batch/dispatch job may be missing or the collect setting was forgotten.

## Duplicate-posting risks

- ORDERS partner CUST-1001 EXTERNAL_REFERENCE=PO-9001: already posted in 100000101; do not reprocess 100000102 without functional confirmation.

## Error rate by partner

| Partner | Total | Errors | Error % |
|---|---:|---:|---:|
| WHSE-3001 | 3 | 3 | 100% |
| CUST-9999 | 2 | 2 | 100% |
| CUST-1002 | 7 | 4 | 57.1% |
| CUST-1001 | 19 | 9 | 47.4% |
| SUPP-2001 | 7 | 0 | 0% |
| BANK-4001 | 1 | 0 | 0% |

## Error rate by message type

| Message | Total | Errors | Error % |
|---|---:|---:|---:|
| DELVRY | 3 | 3 | 100% |
| ORDERS | 17 | 11 | 64.7% |
| INVOIC | 10 | 4 | 40% |
| DESADV | 8 | 0 | 0% |
| PAYEXT | 1 | 0 | 0% |

## Partner follow-up actions (who fixes what)

- **functional** (9 IDocs, clusters C001, C006): Fix the application/data error named in the status text, then reprocess
- **BASIS** (7 IDocs, clusters C002, C008): Transfer to application (BD87 / RBDAPP01 plan)
- **BASIS** (5 IDocs, clusters C003): Dispatch (BD87 / RSEOUT00 plan); check collect setting in WE20
- **BASIS** (4 IDocs, clusters C004): Check port/RFC destination health, then re-dispatch
- **BASIS** (3 IDocs, clusters C005): Fix ALE distribution model / partner profile (WE20), then re-dispatch
- **receiver-config** (2 IDocs, clusters C007): Fix partner profile / process code (WE20) or ALE customising, then reprocess

## BD87 reprocess batch plan (plan only)

> PLAN ONLY — this tool never connects to SAP and never reprocesses. A human executes (or not) in BD87 after fixing causes and confirming duplicates.

Batch size: 4. Ordered by cluster rank; SAFE-REPROCESS clusters only.

- Batch 1 [C002 DESADV/64] 4 IDoc(s): 100000201, 100000202, 100000203, 100000204 — BD87: process in background after confirming no predecessor/duplicate issue
- Batch 2 [C002 DESADV/64] 2 IDoc(s): 100000205, 100000206 — BD87: process in background after confirming no predecessor/duplicate issue
- Batch 3 [C003 INVOIC/30] 4 IDoc(s): 100000301, 100000302, 100000303, 100000304 — BD87/RSEOUT00: dispatch after confirming port/RFC health
- Batch 4 [C003 INVOIC/30] 1 IDoc(s): 100000305 — BD87/RSEOUT00: dispatch after confirming port/RFC health
- Batch 5 [C004 INVOIC/02] 4 IDoc(s): 100000311, 100000312, 100000313, 100000314 — BD87/RSEOUT00: dispatch after confirming port/RFC health
- Batch 6 [C008 ORDERS/64] 1 IDoc(s): 100000701 — BD87: process in background after confirming no predecessor/duplicate issue

### Excluded from the plan

- [C001 ORDERS/51] 8 IDoc(s) FIX-DATA-FIRST — FIX-DATA-FIRST: Reprocessing unchanged data reproduces the same application error.
- [C005 DELVRY/29] 3 IDoc(s) FIX-CONFIG-FIRST — FIX-CONFIG-FIRST: ALE/distribution error is configuration, not payload.
- [C006 ORDERS/51] 1 IDoc(s) DO-NOT-REPROCESS — DO-NOT-REPROCESS: Duplicate-posting risk: the same reference already posted in another IDoc.
- [C007 ORDERS/56] 2 IDoc(s) FIX-CONFIG-FIRST — FIX-CONFIG-FIRST: Typically a missing/incorrect partner profile or process code.
- [C014 ORDERS/99] 1 IDoc(s) UNKNOWN — UNKNOWN: Unknown status 99 for inbound — flagged, never guessed. Check WE02 status help.

## Snapshot diff vs previous export

- New clusters: 14
  - inbound|DESADV|53|application document <n> posted (1)
  - inbound|DESADV|64|idoc ready to be transferred to application (6)
  - inbound|ORDERS|51|sales document <n> already exists for purchase order <val> (1)
  - inbound|ORDERS|56|partner profile not found for partner <val> (2)
  - inbound|ORDERS|64|idoc ready to be transferred to application (1)
  - inbound|ORDERS|69|idoc was edited (1)
  - inbound|ORDERS|70|original of an idoc which was edited (1)
  - inbound|ORDERS|99|custom status from enhancement (1)
  - inbound|PAYEXT|68|error no further processing (1)
  - outbound|DELVRY|29|no partner profile for partner <val> message type delvry (3)
  - outbound|DESADV|03|data passed to port ok (1)
  - outbound|INVOIC|02|error passing data to port <val> rfc destination unavailable (4)
  - outbound|INVOIC|12|dispatch ok (1)
  - outbound|INVOIC|30|idoc ready for dispatch ale (5)
- Resolved clusters: 1
  - outbound|INVOIC|05|translation error in mapping <val> (was 3)
- Persisting clusters: 2
  - inbound|ORDERS|51|material <val> does not exist in plant <n> for order <doc>: 5 -> 8 (+3)
  - inbound|ORDERS|53|application document <n> posted: 1 -> 2 (+1)

## Inputs (SHA-256)

| File | Rows | SHA-256 |
|---|---:|---|
| edidc.csv | 39 | `11b68f4c8636d9e1233a58d27f0ed2b22c99b1b0030dfd3dec130e38378e4dd8` |
| edids.csv | 39 | `86e0206866768ac0563c9d167ab8d4bcff1ccc7023f236a72ab3bec30c5082f4` |
| partner-profiles.csv | 4 | `6a32a5baf6f393d5825e646ae10a12c103a995ffa692431e65d883904210b73f` |
| config.json | 1 | `f275771a78ebd8492aead49a670cbf7518d7c13d0e867656014f2c45b568c77d` |

## Status catalogue used

| Dir | Status | Label | Category | Default retry safety |
|---|---|---|---|---|
| inbound | 50 | IDoc added | ready | SAFE-REPROCESS |
| inbound | 51 | Application document not posted | application-error | FIX-DATA-FIRST |
| inbound | 52 | Application document not fully posted | application-error | UNKNOWN |
| inbound | 53 | Application document posted | posted | DO-NOT-REPROCESS |
| inbound | 54 | Error during formal application check | application-error | FIX-DATA-FIRST |
| inbound | 56 | IDoc with errors added | ale-error | FIX-CONFIG-FIRST |
| inbound | 60 | Error during syntax check of IDoc (inbound) | application-error | FIX-DATA-FIRST |
| inbound | 61 | Processing despite syntax error (inbound) | ready | UNKNOWN |
| inbound | 62 | IDoc passed to application | ready | UNKNOWN |
| inbound | 63 | Error passing IDoc to application | ale-error | FIX-CONFIG-FIRST |
| inbound | 64 | IDoc ready to be transferred to application | ready | SAFE-REPROCESS |
| inbound | 65 | Error in ALE service | ale-error | FIX-CONFIG-FIRST |
| inbound | 66 | IDoc is waiting for predecessor IDoc (serialization) | collect | DO-NOT-REPROCESS |
| inbound | 68 | Error - no further processing | final | DO-NOT-REPROCESS |
| inbound | 69 | IDoc was edited | edited | DO-NOT-REPROCESS |
| inbound | 70 | Original of an IDoc which was edited | edited | DO-NOT-REPROCESS |
| outbound | 01 | IDoc generated | ready | SAFE-REPROCESS |
| outbound | 02 | Error passing data to port | port-error | SAFE-REPROCESS |
| outbound | 03 | Data passed to port OK | posted | DO-NOT-REPROCESS |
| outbound | 04 | Error within control information of EDI subsystem | port-error | FIX-CONFIG-FIRST |
| outbound | 05 | Error during translation | port-error | FIX-CONFIG-FIRST |
| outbound | 06 | Translation OK | ready | UNKNOWN |
| outbound | 07 | Error during syntax check of IDoc (outbound) | application-error | FIX-DATA-FIRST |
| outbound | 08 | Syntax check OK (outbound) | ready | UNKNOWN |
| outbound | 09 | Error during interchange handling | port-error | FIX-CONFIG-FIRST |
| outbound | 10 | Interchange handling OK | posted | DO-NOT-REPROCESS |
| outbound | 11 | Error during dispatch | port-error | SAFE-REPROCESS |
| outbound | 12 | Dispatch OK | posted | DO-NOT-REPROCESS |
| outbound | 13 | Retransmission OK | posted | DO-NOT-REPROCESS |
| outbound | 14 | Interchange acknowledgement expected | collect | DO-NOT-REPROCESS |
| outbound | 15 | Interchange acknowledgement not yet received | collect | DO-NOT-REPROCESS |
| outbound | 16 | Interchange acknowledgement received | posted | DO-NOT-REPROCESS |
| outbound | 17 | Error during final processing | final | UNKNOWN |
| outbound | 18 | Triggering EDI subsystem OK | posted | DO-NOT-REPROCESS |
| outbound | 19 | Data transfer to port OK | posted | DO-NOT-REPROCESS |
| outbound | 20 | Error triggering EDI subsystem | port-error | SAFE-REPROCESS |
| outbound | 21 | Error in ALE service | ale-error | FIX-CONFIG-FIRST |
| outbound | 22 | Dispatch OK, acknowledgement still expected | collect | DO-NOT-REPROCESS |
| outbound | 23 | Error during retransmission | port-error | UNKNOWN |
| outbound | 24 | Control information of EDI subsystem OK | posted | DO-NOT-REPROCESS |
| outbound | 25 | Processing despite syntax error (outbound) | ready | UNKNOWN |
| outbound | 26 | Error during syntax check of IDoc (outbound) | application-error | FIX-DATA-FIRST |
| outbound | 29 | Error in ALE service | ale-error | FIX-CONFIG-FIRST |
| outbound | 30 | IDoc ready for dispatch (ALE) | collect | SAFE-REPROCESS |
| outbound | 32 | IDoc was edited | edited | DO-NOT-REPROCESS |
| outbound | 33 | Original of an IDoc which was edited | edited | DO-NOT-REPROCESS |

_Retry safety is a conservative triage default. Confirm duplicates and predecessor state in WE02/BD87 before any manual reprocessing._
