---
name: sap-idoc-triage
description: Offline triage of SAP IDoc errors from EDIDC/EDIDS exports — root-cause clusters, retry safety, SLA/aging, duplicate risk, BD87 batch plan. Read-only; never connects to SAP and never reprocesses.
---

# sap-idoc-triage skill

Use when the user has (or can export) EDIDC/EDIDS CSVs and wants to understand
an IDoc backlog: what is failing, why, what is safe to reprocess, who fixes what.

## Run

```bash
node dist/cli.js analyze <export-dir> --as-of <ISO-datetime> --out <report-dir> --fail-on never
# add --previous <older-export-dir> for trend, --anonymise before sharing
```

If exports don't exist yet, give the SE16/WE02 export recipe from the README
(EDIDC + EDIDS fields) and `init` templates. Do not invent backlog data.

## Report back

Lead with the verdict, then top clusters (count, retry safety, owner), SLA
breaches, stuck-in-collect, duplicate-posting risks, and the batch plan size.
Link the generated Markdown report.

## Hard rules

- Never connect to SAP; never reprocess or claim to have reprocessed. The BD87
  batch plan is a plan for a human.
- Never present retry safety as an instruction; surface UNKNOWNs and
  duplicate risks explicitly.
- Fictionalise/anonymise partner and user identifiers before sharing reports
  outside the user's team (`--anonymise`).
