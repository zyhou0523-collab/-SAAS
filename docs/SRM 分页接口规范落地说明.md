# SRM 分页接口规范落地说明

## 当前结论

阶段 5.6.11 已恢复 SRM Real Backend 核心列表接口的 200 基线，但尚未把所有列表接口改造成统一分页响应结构。

当前列表接口仍主要返回：

```json
{
  "code": 0,
  "message": "ok",
  "data": []
}
```

## 建议分页契约

后续 SRM Real Backend 列表接口建议统一支持：

| 参数 | 说明 |
| --- | --- |
| `pageNum` | 页码，从 1 开始 |
| `pageSize` | 每页条数 |
| `keyword` | 关键字 |
| `status` / 模块状态字段 | 状态筛选 |

建议响应：

```json
{
  "code": 0,
  "message": "ok",
  "data": {
    "records": [],
    "total": 0,
    "pageNum": 1,
    "pageSize": 10
  }
}
```

## 未在本轮直接改造的原因

- 当前 Preview 页面仍按数组结构渲染，直接切换分页 envelope 会破坏现有页面。
- 本轮目标是修复 Real Backend 500 和 mapper/schema 对齐，不做大面积前端适配。
- 统一分页需要前端 table 组件、API adapter、Controller、Service、Mapper 同步改造。

## 下一步落地顺序

1. 增加统一 `PageResult<T>`。
2. Controller 接收 `pageNum/pageSize`。
3. Mapper 增加 `limit/offset` 或接入分页插件。
4. 前端 API adapter 兼容数组与分页 envelope。
5. 页面 table 统一接收 `records/total`。
6. Preview API 保持同一分页响应结构。

