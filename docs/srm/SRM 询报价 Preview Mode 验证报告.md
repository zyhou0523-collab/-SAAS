# SRM 询报价 Preview Mode 验证报告

## 验证范围

本报告覆盖：
- 询价单列表、新建、详情、发布、关闭、取消。
- 报价单列表、详情、提交、撤回。
- 价格对比和推荐供应商。
- Alpha/Beta 租户隔离。
- 供应商用户按 supplier_id 隔离。

## 当前验证结论

已通过代码级 mock 调用和 HTTP Preview API 验证：
- Alpha 租户可见 5 张询价单。
- Beta 租户可见 5 张询价单。
- Alpha 供应商用户仅看到发给自身绑定供应商的询价和报价。
- 价格对比可读取询价行、报价行和推荐结果。
- 推荐动作可更新 `srm_price_compare` mock 数据。
- 供应商用户访问价格对比接口返回 403。
- 新增路由 `/srm/sourcing/inquiries`、`/srm/sourcing/quotations`、`/srm/sourcing/price-compare` 返回 200。
- SRM 工作台和供应商管理接口仍可访问。

## 未验证项

- Java/Maven/MySQL 运行态未验证。
- Docker 部署未验证。

## 预览地址

- WEB：`http://127.0.0.1:5188`
- API：`http://127.0.0.1:8080/api/srm/inquiries`
