# platform-integration

集成中心模块。

## 模块定位

- 负责开放 API、Webhook、外部系统连接器、集成任务和数据交换。
- 面向 ERP、PLM、OA、TMS、第三方 WMS/MES 等系统预留适配层。

## 边界约束

- 不沉淀业务主数据的最终事实来源。
- 不把外部系统字段直接泄漏到业务域模型。

## 后续扩展

- `api`：连接器、接口密钥、Webhook、任务接口。
- `application`：接口编排、重试、幂等、映射转换。
- `domain`：连接器、集成任务、数据映射模型。
- `infrastructure`：HTTP、MQ、SFTP、数据库、ERP SDK 适配。

