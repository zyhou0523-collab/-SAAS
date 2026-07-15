# WMS Stage 6.5 Known Issues

## MySQL Credentials

Local MySQL service is running, but the available `root` credentials are not valid:

- no-password login failed
- `change-me-local` login failed

DDL execution is blocked until a valid local development or integration database credential is provided.

## Real MySQL DDL Not Executed

The Stage 6.2 to 6.5 WMS SQL chain has not been executed in this run because authentication failed. The scripts and validation queries are prepared for repeatable execution.

## Inbound Draft Persistence Validation

The MySQL mapper path compiles and dev profile reaches datasource initialization, but full persistence smoke is blocked by database authentication.

## Read Model Enrichment

Material, supplier and customer names are still not enriched from a real MDM service in the persistence path. Stage 6.6 should connect MDM read services instead of static references.

## Inventory Mutation

Inventory posting, receipt confirmation, stock increase, stock decrease, freeze and lock remain intentionally out of scope.

## Mobile Scope

Mobile WMS migration remains out of scope for Stage 6.5.
