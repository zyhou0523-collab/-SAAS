# WMS Stage 6.5 Base Data Write Report

## Implemented Scope

Stage 6.5 adds minimum write contracts for:

- `wms_warehouse`
- `wms_area`
- `wms_location`

## APIs

- `POST /api/wms/warehouses`
- `PUT /api/wms/warehouses/{id}`
- `POST /api/wms/warehouses/{id}/enable`
- `POST /api/wms/warehouses/{id}/disable`
- `POST /api/wms/areas`
- `PUT /api/wms/areas/{id}`
- `POST /api/wms/areas/{id}/enable`
- `POST /api/wms/areas/{id}/disable`
- `POST /api/wms/locations`
- `PUT /api/wms/locations/{id}`
- `POST /api/wms/locations/{id}/enable`
- `POST /api/wms/locations/{id}/disable`

## Backend Components

- `WmsBaseDataCommandController`
- `WmsBaseDataCommandService`
- `WmsBaseDataCommandServiceImpl`
- `WmsBaseDataCommandRepository`
- `WmsPreviewBaseDataCommandRepository`
- `WmsPersistenceBaseDataCommandRepository`
- `WmsBaseDataCommandMapper`

## Validation Rules

- Header tenant is required.
- Request tenant cannot conflict with header tenant.
- Warehouse code/name are required.
- Area must reference warehouse code.
- Location must reference warehouse code and area code.
- Disabling a warehouse is blocked when enabled child areas exist.
- Disabling an area is blocked when enabled child locations exist.

## Smoke Result

Preview smoke passed:

- Warehouse create/update.
- Area create.
- Location create/disable/enable.
- Unauthorized tenant `T10002` was blocked with `code=403`.

All command responses include `inventoryMutation=disabled`.
