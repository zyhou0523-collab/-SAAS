# SRM 供应商资质功能说明

## 功能范围

供应商资质用于管理营业执照、质量体系认证、运输许可证、环保合规证明等附件和有效期。

## 资质状态

| 状态 | 含义 |
| --- | --- |
| NOT_UPLOADED | 未上传 |
| PENDING_REVIEW | 待审核 |
| VALID | 有效 |
| EXPIRING | 即将过期 |
| EXPIRED | 已过期 |
| REJECTED | 已驳回 |

## 文件中心接入

资质表保留 `file_id` 和 `file_name`。后续真实后端应通过平台文件中心上传附件，再将文件 ID 写入 `srm_supplier_qualification`。

## 到期预警

本阶段仅展示状态。正式后端可通过定时任务扫描 `expire_date`，自动将资质状态置为 `EXPIRING` 或 `EXPIRED`，并写入消息中心。
