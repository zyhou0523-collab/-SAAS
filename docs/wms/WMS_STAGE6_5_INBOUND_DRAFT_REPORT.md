# WMS Stage 6.5 Inbound Draft Report

## Implemented Scope

Stage 6.5 implements inbound draft document commands only. It does not post receipts, does not increase inventory and does not generate formal inventory ledger rows.

## APIs

- `POST /api/wms/inbound-orders/drafts`
- `PUT /api/wms/inbound-orders/{id}/draft`
- `POST /api/wms/inbound-orders/{id}/submit`
- `POST /api/wms/inbound-orders/{id}/cancel`
- `POST /api/wms/inbound-orders/{id}/close-contract`

## Backend Components

- `WmsInboundDraftController`
- `WmsInboundDraftService`
- `WmsInboundDraftServiceImpl`
- `WmsInboundDraftRepository`
- `WmsPreviewInboundDraftRepository`
- `WmsPersistenceInboundDraftRepository`
- `WmsInboundDraftCommandMapper`
- `WmsInboundDraftRequest`
- `WmsInboundDraftVO`

## Status Contract

- `DRAFT`
- `RELEASED`
- `CANCELLED`
- `CLOSED`

Reserved for later stages:

- `PARTIAL_RECEIVED`
- `RECEIVED`

## Idempotency

For source-driven drafts, Stage 6.5 checks `(tenant_id, source_module, source_business_no)` and returns the existing active draft instead of creating another effective draft.

## Smoke Result

Preview smoke passed:

- Draft create returned `DRAFT`.
- Submit returned `RELEASED`.
- Cancel returned `CANCELLED`.
- Close contract returned `CLOSED`.
- Inventory read API still returned read-only balance data; no stock mutation API was introduced.
