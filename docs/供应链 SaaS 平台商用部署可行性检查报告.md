# 供应链 SaaS 平台商用部署可行性检查报告

检查日期：2026-07-07  
结论摘要：当前平台可以做前端预览和架构演示，但尚不具备商用部署、私有化部署、Docker 部署和版本发布基础。部署能力需要作为 SRM 前置整改重点之一。

## 1. 部署能力检查表

| 检查项 | 当前状态 | 评价 |
| --- | --- | --- |
| 本地前端启动 | 支持 | `npm run dev` 启动静态预览服务 |
| 本地后端启动 | 理论支持，当前环境不支持 | 本机未安装 Java/Maven |
| 测试环境部署 | 未提供 | 缺少 profile、脚本、文档 |
| 生产环境部署 | 未提供 | 缺少生产配置、安全配置 |
| Dockerfile | 未发现 | 缺口 |
| docker-compose.yml | 未发现 | 缺口 |
| 前端独立构建 | 未形成正式构建 | 当前无 Vite/Vue build |
| 后端独立打包 | Maven POM 有插件 | 需 Java/Maven 环境验证 |
| 数据库初始化脚本 | 有 SQL | 缺少完整 schema/migration/执行说明 |
| 数据库版本迁移 | 未发现 | 建议 Flyway/Liquibase |
| Nginx 配置 | 未发现 | 缺口 |
| 环境变量配置 | 不完整 | 后端无 datasource env |
| 日志目录配置 | 未提供 | 缺口 |
| 文件上传目录配置 | 未提供 | 缺口 |
| 备份恢复 | 未提供 | 缺口 |
| 版本升级 | 未提供 | 缺口 |
| 部署文档 | README 有基础启动说明 | 不足以商用交付 |
| 演示数据初始化 | 有 SQL 和前端 mock | 需可重复执行 |
| 默认演示账号 | 有 | 需生产环境禁用 |
| 生产安全建议 | 未提供 | 缺口 |

## 2. 与 WMS 部署能力对比

WMS 已具备更成熟的运行配置雏形：

- MySQL datasource 环境变量
- CORS 环境变量
- Spring Boot 后端可按 profile 配置
- Vue3/Vite 前端具备 build/preview 脚本

平台主工程应吸收这些实践，而不是继续停留在静态预览服务。

## 3. 推荐商用部署形态

### 3.1 本地开发

- MySQL 8
- Redis
- 后端 Spring Boot
- 前端 Vue3/Vite
- 可选 MinIO 本地文件存储

### 3.2 测试/演示环境

- docker-compose 启动 MySQL、Redis、MinIO、后端、前端/Nginx
- 自动执行 migration
- 自动初始化 demo 租户和演示账号

### 3.3 生产/私有化

- 前后端分离部署
- Nginx 静态资源和反向代理
- MySQL 主从或云数据库
- Redis 独立实例
- 文件对象存储或 NAS
- 日志输出到文件/ELK/云日志
- 数据备份和恢复脚本

## 4. 必补文件清单

| 文件 | 目的 |
| --- | --- |
| `backend/platform-bootstrap/src/main/resources/application-dev.yml` | 开发环境配置 |
| `backend/platform-bootstrap/src/main/resources/application-test.yml` | 测试环境配置 |
| `backend/platform-bootstrap/src/main/resources/application-prod.yml` | 生产环境配置 |
| `backend/Dockerfile` | 后端镜像 |
| `frontend/Dockerfile` | 前端构建镜像 |
| `deploy/docker-compose.yml` | 一键演示部署 |
| `deploy/nginx.conf` | 前端和 API 代理 |
| `backend/sql/migration` | 版本化数据库脚本 |
| `docs/部署说明.md` | 商用部署文档 |
| `docs/版本发布流程.md` | 发布和升级流程 |

## 5. 结论

当前平台暂不适合商用部署。SRM 开发前至少应补齐 dev/test/prod 配置、数据库连接、Docker Compose 演示环境、后端启动验证和初始化脚本；公有云 SaaS、专属云、私有化部署可以后续分阶段增强。
