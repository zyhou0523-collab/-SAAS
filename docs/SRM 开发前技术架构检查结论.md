# SRM 开发前技术架构检查结论

检查日期：2026-07-07  
结论摘要：当前平台方向可以继续，但不建议马上进入 SRM 正式业务开发。建议先完成 P0 底座整改，再以受控范围进入 SRM。

## 1. 十个关键问题回答

| 问题 | 结论 |
| --- | --- |
| 当前 SaaS 平台底座是否适合继续作为供应链大平台主工程？ | 适合继续作为主工程骨架，但需补齐生产级底座 |
| 当前平台底座技术栈是否适合融合若依 WMS？ | 后端方向兼容，前端需升级，不能直接复制 WMS |
| 当前平台底座技术栈是否适合融合若依 OA？ | 可预留集成/融合能力，但需先补 workflow、todo、message |
| 当前平台是否适合马上进入 SRM 模块开发？ | 不建议马上进入正式 SRM |
| SRM 前必须先修复什么？ | 后端启动、数据库、认证、租户隔离、MDM API、接口规范 |
| 哪些可在 SRM 中同步优化？ | 页面体验、部分字典、日志字段、导入导出体验 |
| 哪些可放到 WMS/OA 迁移阶段？ | WMS 表迁移、旧接口适配、OA 审批流融合、历史数据迁移 |
| 距离商用部署缺什么？ | Docker、Nginx、profile、migration、备份恢复、安全配置、发布流程 |
| 是否建议继续沿用现有技术栈？ | 后端 Spring Boot 3.3 + Java 17 可沿用；前端建议升级 Vue3 |
| 是否需要调整平台底座技术路线？ | 需要从“演示骨架”调整为“RuoYi 风格企业平台底座” |

## 2. 推荐技术路线

后端：

- Java 17
- Spring Boot 3.3.x
- Maven 多模块、模块化单体优先
- MyBatis-Plus 或 MyBatis
- Spring Security 或 Sa-Token 二选一
- JWT/Token + Redis
- MySQL 8
- Flyway/Liquibase migration
- OpenAPI/Knife4j

前端：

- Vue3
- Vite
- TypeScript
- Element Plus
- Pinia
- Vue Router
- Axios
- RuoYi-Vue / RuoYi-Vue-Plus 风格菜单、权限、布局

部署：

- Dockerfile
- docker-compose 演示环境
- Nginx 前端代理
- dev/test/prod profile
- 初始化脚本和版本升级脚本

## 3. 是否可以进入 SRM

不建议直接进入完整 SRM 业务开发。  
可以在以下前提下进入 SRM 的“受控启动阶段”：

1. 只做 SRM 模块边界、菜单、权限点、数据模型设计。
2. 不开发采购订单、送货单、报价、对账等复杂闭环。
3. 先完成平台底座 P0 整改。
4. MDM 正式接口能被 SRM 引用。
5. tenant_id 后端强隔离已经验证。

## 4. 最终结论

当前平台骨架方向正确，但底座成熟度不足。正确路线不是推倒重来，而是把当前骨架升级成正式 RuoYi 风格企业 SaaS 底座，然后再进入 SRM 业务建设。
