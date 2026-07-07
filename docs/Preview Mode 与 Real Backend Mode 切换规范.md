# Preview Mode 与 Real Backend Mode 切换规范

制定日期：2026-07-07

## 切换目标

Preview Mode 和 Real Backend Mode 不是两套产品，而是同一接口契约下的两种运行实现。前端页面、菜单、权限点、请求路径和响应结构必须保持一致，避免后续真实后端接入时大面积改造。

## 模式识别

| 项目 | Preview Mode | Real Backend Mode |
| --- | --- | --- |
| API 实现 | Node preview API 或 mock-memory | Spring Boot controller |
| 数据来源 | 前端 mock 数据、内存数据 | MySQL |
| 运行依赖 | Node.js | JDK、Maven、MySQL、Redis 可选 |
| 适用场景 | 产品演示、流程评审、页面验收 | 联调、测试、部署、商业交付 |
| 租户隔离 | 演示隔离 | SQL 层强隔离 |
| 权限控制 | 菜单和按钮预览 | 认证、授权、数据权限拦截 |

## 环境变量规范

前端必须通过统一配置读取 API 基础路径：

```text
PLATFORM_API_BASE_URL=http://127.0.0.1:8080/api/platform
PLATFORM_PREVIEW_MODE=mock-memory
PLATFORM_TENANT_HEADER=X-Tenant-Id
```

生产或 Nginx 同源部署：

```text
PLATFORM_API_BASE_URL=/api/platform
PLATFORM_PREVIEW_MODE=false
PLATFORM_TENANT_HEADER=X-Tenant-Id
```

当前原生预览仍读取 `frontend/env.js`，新增 `.env.development` 和 `.env.production` 用于后续 Vue/Vite 化、部署脚本和模式统一。

## API 路径规范

- 平台底座：`/api/platform/**`
- MDM 主数据：`/api/mdm/**`
- SRM 模块：`/api/srm/**`
- WMS 模块：`/api/wms/**`
- MES 模块：`/api/mes/**`
- OA 模块：`/api/oa/**`
- 集成中心：`/api/integration/**`
- 数据看板：`/api/report/**`
- AI 能力：`/api/ai/**`

Preview API 和真实后端必须使用相同路径、相同方法、相同请求参数和相同响应结构。

## 响应结构规范

统一响应结构延续平台 `ApiResult` 思路：

```json
{
  "code": 0,
  "message": "ok",
  "data": {},
  "timestamp": "2026-07-07T00:00:00.000Z"
}
```

分页响应建议：

```json
{
  "list": [],
  "total": 0,
  "pageNum": 1,
  "pageSize": 10
}
```

## 切换步骤

从 Preview Mode 切换到 Real Backend Mode 前必须完成：

1. 确认接口契约未变化。
2. 将前端 API base 从 preview API 切换到 Spring Boot 地址。
3. 执行 MySQL schema、init data、demo data、migration。
4. 启动 Spring Boot 对应 profile。
5. 验证登录、菜单、租户、权限、模块授权。
6. 验证模块列表、查询、新增、编辑、删除、启停等接口。
7. 验证 tenant_id 强隔离。
8. 验证操作日志和接口日志。
9. 验证错误码和异常响应。
10. 记录切换问题和修复结果。

## 禁止事项

- 禁止前端为 mock API 和真实后端写两套业务口径。
- 禁止在 Preview Mode 中绕过接口契约直接读取页面局部私有数据。
- 禁止真实后端信任前端传入的 `tenant_id`。
- 禁止把 SRM、WMS、MES、OA 业务逻辑写入平台底座接口。
- 禁止在未验证 tenant_id 拦截前开放正式业务写接口。

## 当前状态

当前项目仍可继续使用 `http://127.0.0.1:5188` 进行 Preview Mode 验收。Real Backend Mode 已有代码、配置和 SQL 基线，但需要在具备 JDK、Maven、MySQL、Docker 的环境中完成运行态验证。
