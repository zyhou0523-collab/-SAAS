# SRM 履约来源扩展设计

## 设计原则

履约来源必须是可扩展枚举，不应固定为 WMS。SRM 应以通用履约结果为结算输入，来源系统通过标准 API 或集成中心写入。

## 来源枚举

- `MANUAL`
- `SUPPLIER`
- `ERP`
- `WMS`
- `MES`
- `THIRD_PARTY`

## 后续扩展

- 可在集成中心配置来源系统授权、字段映射和幂等规则。
- 可增加事件流：`FulfillmentResultReceived`、`FulfillmentExceptionRaised`。
- 可为不同来源增加签名、白名单、重放校验。

## 与 WMS 的边界

WMS 若存在，只负责仓储执行事实；SRM 只消费其结果作为履约来源之一。SRM 不创建 WMS 收货单、不执行上架、不维护库存。
