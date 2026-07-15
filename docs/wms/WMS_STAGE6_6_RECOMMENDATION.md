# WMS Stage 6.6 Recommendation

## Recommended Branch

`codex/wms-stage6.6-receipt-contract-and-inventory-guardrails`

## Entry Criteria

- Provide valid local MySQL development credentials.
- Execute WMS SQL scripts `001` to `005`.
- Archive `stage6_5_mysql_validation.sql` output.
- Confirm WMS base-data and inbound-draft MySQL smoke results.

## Recommended Scope

1. Add receipt contract APIs without inventory posting.
2. Add explicit inventory mutation guardrails and error codes.
3. Add MDM-backed option queries for material, supplier, customer, warehouse, area and location.
4. Add integration tests using a local MySQL schema.
5. Add inbound draft line detail read APIs if list aggregation is not enough.
6. Add audit/interface logging around WMS command APIs.

## Non-Scope

- Real inventory increase.
- Real inventory deduction.
- Full receipt posting.
- Full outbound shipment posting.
- Mobile app migration.
- SRM sealed flow refactor.
