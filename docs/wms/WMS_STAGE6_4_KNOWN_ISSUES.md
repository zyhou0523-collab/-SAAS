# WMS Stage 6.4 Known Issues

## Persistence Execution

The repository now has a MySQL read path, but the Stage 6.4 environment still needs a DBA-executed database validation run for:

- actual DDL execution
- index creation confirmation
- explain-plan review
- result comparison between preview data and MySQL seed data

## Line Aggregation

Inbound and outbound read models join the first matching line rows through header-line joins. Stage 6.5 should decide whether to provide dedicated line APIs or aggregate line data for header list display.

## Material And Partner Names

Persistence read models currently return MDM codes and IDs from WMS tables. Material, supplier and customer display names should be enriched from the platform MDM read path in Stage 6.5.

## Inventory Mutation

Inventory increase, deduction, lock and freeze operations remain intentionally unimplemented. A separate transaction design and database locking strategy is still required.

## SRM Coupling

SRM-WMS adapter endpoints are contract-only preview endpoints. They do not create WMS inbound drafts and do not notify SRM. This is intentional for Stage 6.4.

## Flyway Adoption

The Flyway-ready script is prepared but not moved into a central auto-run migration directory. DBA review is still required before official database rollout.
