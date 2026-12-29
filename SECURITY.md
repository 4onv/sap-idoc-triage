# Security

- This tool is offline and read-only: it parses local CSV/JSON exports and writes
  local reports. It never connects to SAP or any network service.
- Treat your exports as sensitive: they can contain partner numbers, user names
  and business references. Use `--anonymise` before sharing reports, and never
  attach raw exports to public issues — fictionalise a minimal reproduction.
- Report vulnerabilities via GitHub Security Advisories on this repository
  (preferred) or a minimal issue without sensitive data.
