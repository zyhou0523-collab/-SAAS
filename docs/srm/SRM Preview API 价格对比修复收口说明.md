# SRM Preview API 价格对比修复收口说明

日期：2026-07-14

## 问题

Preview API 原先支持：

```text
GET /api/srm/price-compare/{inquiryId}
POST /api/srm/price-compare/{inquiryId}/recommend
```

但缺少：

```text
GET /api/srm/price-compare
```

导致 Preview Mode 价格对比列表接口返回 404。

## 修复

已在 `frontend/scripts/preview-api.mjs` 增加列表接口：

```text
GET /api/srm/price-compare
```

实现策略：

- 复用 `listInquiries`。
- 过滤 `DRAFT` 与 `CANCELLED` 状态。
- 复用 `pageResult` 返回分页对象。

## 回归

在 `18080` 修复回归端口验证：

```text
GET /api/srm/price-compare?pageNum=1&pageSize=5
```

结果：

- `code=0`
- `total=4`
- `count=4`

详情接口验证：

- `GET /api/srm/price-compare/IQ-T10001-002`：PASS
- `GET /api/srm/price-compare/IQ-T10001-004`：PASS

## 8080 状态

原 `8080` Preview API 仍是旧进程。由于停止旧进程的自动授权审核多次超时，本轮未强制杀掉 8080。

处理建议：

```powershell
cd frontend
npm run api
```

下次重启 8080 后会加载本修复。

## 结论

代码修复已完成，`18080` 已回归通过。封版前建议保留该修复。
