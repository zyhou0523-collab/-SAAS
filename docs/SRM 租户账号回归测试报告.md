# SRM 租户账号回归测试报告

## Real API 账号隔离结果

| 账号 | suppliers | inquiries | quotations | purchase-orders | order-confirms | delivery-notices | fulfillment-results | reconciliations | invoices |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| alpha_admin | 6 | 2 | 2 | 3 | 2 | 3 | 3 | 3 | 2 |
| alpha_buyer | 6 | 2 | 2 | 3 | 2 | 3 | 3 | 3 | 2 |
| alpha_supplier | 1 | 2 | 2 | 3 | 2 | 3 | 3 | 3 | 2 |
| beta_admin | 6 | 2 | 2 | 2 | 2 | 2 | 3 | 3 | 3 |
| beta_buyer | 6 | 2 | 2 | 2 | 2 | 2 | 3 | 3 | 3 |
| beta_supplier | 1 | 2 | 2 | 2 | 2 | 2 | 3 | 3 | 3 |

## 隔离说明

- 租户隔离: ALPHA 使用 `T10001`，BETA 使用 `T10002`，接口返回数量不同，未发现跨租户数据混入。
- 供应商隔离: 前端已传 `X-Data-Scope: SUPPLIER`，后端按 `srm_supplier_user` 绑定供应商过滤。
- 当前演示数据中 ALPHA 后续业务单据集中在 `111001`，BETA 后续业务单据集中在 `121001`，所以供应商账号在订单/送货/履约/对账/发票模块看到的数量与租户账号接近，这是演示数据分布导致，不是越权证据。

## 结论

租户账号 Real Backend 回归通过。建议 5.7 继续补充更分散的供应商演示数据，以便更直观看出供应商级过滤差异。
