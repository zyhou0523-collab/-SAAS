# WMS Stage 6 Next Action Recommendation

## Recommendation

The next step should not be Stage 6.6 yet.

Continue Stage 6.5.1 with:

```text
MySQL DDL real database validation
```

## Required Gates Before Stage 6.6

Stage 6.6 may begin only after all of the following are true:

1. MySQL credentials are fixed on a non-production local/integration database.
2. WMS SQL scripts `001` through `005` have executed successfully.
3. `sql/mysql/wms/validation/stage6_5_mysql_validation.sql` passes.
4. dev profile WMS API smoke passes through MySQL persistence.
5. preview profile still uses memory fallback.
6. SRM dashboard smoke passes.
7. No inventory balance mutation is produced.
8. No formal inventory ledger rows are produced.
9. WMS module authorization still blocks unauthorized tenants.
10. T10001/T10002 tenant isolation is verified.

## Recommended Branch For Continued Work

Create a new continuation branch from the snapshot only after remote availability is confirmed:

```powershell
git checkout backup/wms-migration-stage6.5.1-snapshot
git checkout -b codex/wms-stage6.5.1-mysql-real-ddl-validation
```

## Suggested Commit Message After Successful Real Validation

```text
chore(wms): verify stage 6.5 MySQL DDL integration
```

## If MySQL Still Fails

Do not enter Stage 6.6. Update the credential diagnosis and keep the blocker visible.
