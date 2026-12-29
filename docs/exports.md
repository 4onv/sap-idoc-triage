# Export recipes

## SE16/SE16N (recommended)

1. EDIDC: selection by `CREDAT` (your window), optionally `MESTYP`/`STATUS`.
   Field list: DOCNUM, DIRECT, STATUS, MESTYP, IDOCTP, SNDPRN, RCVPRN,
   SNDPOR, RCVPOR, CREDAT, CRETIM. Export as spreadsheet/CSV.
2. EDIDS: same DOCNUM range (or `LOGDAT` window). Fields: DOCNUM, STATUS,
   STATXT, STACOD, LOGDAT, LOGTIM, UNAME.
3. Optional WE20 summary: partner, message type, direction, process code,
   immediate vs collect. A hand-maintained CSV for your top partners is enough.

## WE02/WE05 list export

Export the list, then rename headers to the EDIDC names above. You still need
EDIDS for status texts; without it the verdict is INCOMPLETE (degraded).

## Reference column for duplicate detection

Add `EXTERNAL_REFERENCE` (partner PO/delivery/invoice number) from your mapping
table or an enhancement if available. `REFEXT`, `REFERENCE`, `REFINT`,
`REFGRP`, `REFMES` are also recognised, in that priority order.
