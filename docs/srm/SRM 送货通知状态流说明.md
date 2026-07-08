# SRM 送货通知状态流说明

## 送货通知状态

| 状态 | 含义 |
| --- | --- |
| `DRAFT` | 草稿 |
| `SUBMITTED` | 已提交 |
| `CANCELLED` | 已取消 |
| `CHANGED` | 已变更 |
| `PENDING_EXTERNAL_RECEIVE` | 待外部系统接收 |
| `SENT_EXTERNAL` | 已发送外部系统 |
| `EXTERNAL_RECEIVE_FAILED` | 外部系统接收失败 |
| `PARTIAL_FULFILLED` | 部分履约 |
| `FULFILLED` | 已履约 |
| `CLOSED` | 已关闭 |

## 对外交互状态

| 状态 | 含义 |
| --- | --- |
| `NO_NEED` | 无需同步 |
| `NOT_SYNCED` | 未同步 |
| `PENDING_SYNC` | 待同步 |
| `SYNCING` | 同步中 |
| `SYNCED` | 已同步 |
| `SYNC_FAILED` | 同步失败 |
| `RETRY_SUCCESS` | 已重试成功 |

## 状态边界

履约状态只表达供应商交付计划和通知协同状态，不表达仓储实收、质检、上架或库存状态。
