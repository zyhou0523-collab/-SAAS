# WMS Stage 6 Git Branch Handoff Guide

## Branch Strategy

- SRM sealed branch `chore/workspace-cleanup-after-srm-v1.0` is a baseline only.
- Do not commit WMS content to the SRM sealed branch.
- Current WMS snapshot branch: `backup/wms-migration-stage6.5.1-snapshot`.
- Current WMS Stage 6.5.1 working branch: `codex/wms-stage6.5.1-mysql-ddl-verification`.
- Current checkpoint is not a release branch and not a tag.
- Do not create `release/saas-platform-wms-v1.0` until WMS V1.0 acceptance is ready.
- Do not use `--force` or `--force-with-lease` for the snapshot branch.

## Recommended Pull On A New Computer

```powershell
git clone https://github.com/zyhou0523-collab/-SAAS.git
cd -SAAS
git fetch --all
git checkout backup/wms-migration-stage6.5.1-snapshot
git log --oneline -10
git status
```

Expected checkpoint chain:

```text
713714f docs(wms): document stage 6.5 MySQL credential blocker
ac3a570 feat(wms): add stage 6.5 MySQL validation and inbound draft flow
58fab67 feat(wms): add stage 6.4 persistence read models and SRM adapter contracts
48ef31e feat(wms): add stage 6.3 read models and MDM integration contracts
14e9e51 feat(wms): add stage 6.2 module skeleton and api contracts
3a8dbbd docs(wms): add stage 6.1 migration assessment reports
```

The local repository also contains `e9dd6c6`, an earlier Stage 6.5.1 documentation checkpoint before `713714f`.

## If The Snapshot Branch Is Not On Remote

On the original machine:

```powershell
git checkout backup/wms-migration-stage6.5.1-snapshot
git status
git push -u origin backup/wms-migration-stage6.5.1-snapshot
```

Do not push the SRM sealed branch. Do not push tags.

## Current Remote Verification Note

Local Git shows the snapshot branch tracking `origin/backup/wms-migration-stage6.5.1-snapshot`, but direct remote verification failed during handoff due to a reset HTTPS connection. Confirm remote availability from a stable network before depending on a new computer pull.
