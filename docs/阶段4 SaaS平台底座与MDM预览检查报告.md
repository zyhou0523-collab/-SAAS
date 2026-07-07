# 阶段4 SaaS平台底座与MDM预览检查报告

检查日期：2026-07-07  
检查范围：供应链 SaaS 平台主工程、平台底座、租户/权限/模块授权、MDM 主数据中心、前后端启动条件和演示数据。  
检查结论：前端 WEB 预览环境和 Node 预览 API 已可访问，平台底座和 MDM 页面可做界面级预览；Spring Boot 正式后端因本机缺少 Java/Maven 未能启动，当前不建议直接进入阶段 5 SRM 正式业务开发。

## 1. 当前项目启动情况

- 工程目录：`C:\Users\80015587\Documents\SRM\supply-chain-saas-platform`
- 当前 Git 分支：`master`
- Git 提交状态：工作区干净，阶段 4/平台底座已完成本地基线提交。
- 最近提交记录：`91b6b07 chore: establish supply chain SaaS platform baseline`。
- 未提交风险：当前无未提交文件。
- 前端状态：已在线，`http://127.0.0.1:5188` 返回 HTTP 200。
- 预览 API 状态：已在线，`http://127.0.0.1:8080/api/platform/health` 返回 HTTP 200，模式为 `mock-memory`。
- Spring Boot 后端状态：未在线，本机仍缺少 Java/Maven。
- 数据库状态：未发现可运行的后端真实 datasource 联调结果；当前可预览数据来自前端 mock 数据、Node 预览 API 和项目内 SQL 脚本。

## 2. 前端启动命令

前端目录：

```powershell
cd C:\Users\80015587\Documents\SRM\supply-chain-saas-platform\frontend
```

当前可用启动方式：

```powershell
$env:PORT='5188'
npm run dev
```

或：

```powershell
$env:PORT='5188'
node .\scripts\dev-server.mjs
```

前端技术栈：Node.js 静态预览服务，`package.json` 当前无第三方依赖。  
本机 Node 版本：`v26.2.0`。  
前端语法检查结果：`main.js`、`menu.js`、`routes.js`、`foundation-data.js`、`placeholders.js` 均通过 `node --check`。

## 3. 后端启动命令

后端目录：

```powershell
cd C:\Users\80015587\Documents\SRM\supply-chain-saas-platform\backend
```

项目 README 中规划的启动方式：

```powershell
mvn -pl platform-bootstrap -am spring-boot:run
```

后端技术栈：Spring Boot 3.3.5、Java 17、Maven 多模块、模块化单体。  
后端端口配置：`8080`，配置文件为 `backend/platform-bootstrap/src/main/resources/application.yml`。  
本机检查结果：`java -version` 和 `mvn -v` 均提示命令不存在，因此后端无法在当前环境启动。

## 4. WEB 预览地址

- 前端 WEB 预览地址：`http://127.0.0.1:5188`
- 后端服务地址：预览 API 为 `http://127.0.0.1:8080`；Spring Boot 正式服务计划使用同一端口，当前未启动
- 后端接口基础路径：`/api/platform`
- 后端健康检查：`GET http://127.0.0.1:8080/api/platform/health`，预览 API 返回 HTTP 200
- 当前前端端口：`5188`
- 当前后端端口：`8080`，由 Node 预览 API 监听

## 5. 数据库连接情况

- 当前后端配置未包含 datasource、driver、username、password 等数据库连接项。
- 项目内已有 SQL 脚本：
  - `backend/sql/platform-foundation-demo.sql`
  - `backend/sql/platform-mdm-schema.sql`
  - `backend/sql/platform-mdm-demo-data.sql`
- MDM DDL 共识别 19 张 `mdm_*` 表，均包含 `tenant_id`。
- MDM 编码唯一性约束按租户维度设计，例如 `(tenant_id, material_code)`、`(tenant_id, supplier_code)`、`(tenant_id, warehouse_id, location_code)`。
- 当前预览使用前端 mock 数据，不是实际数据库联调结果。

## 6. 可用演示账号

统一密码：`admin123`

| 账号 | 角色 | 租户 | 用途 |
| --- | --- | --- | --- |
| `superadmin` | 平台超级管理员 | PLATFORM | 查看全部租户、套餐、模块授权、系统设置、所有模块菜单 |
| `alpha_admin` | 租户管理员 | ALPHA / T10001 | 查看 Alpha 租户内底座和授权模块 |
| `alpha_buyer` | 采购员 | ALPHA / T10001 | 查看 Alpha 采购相关菜单 |
| `alpha_warehouse` | 仓管员 | ALPHA / T10001 | 验证 Alpha 的 WMS 授权和 MDM 数据 |
| `alpha_supplier` | 供应商用户 | ALPHA / T10001 | 验证供应商角色菜单范围 |
| `beta_admin` | 租户管理员 | BETA / T10002 | 查看 Beta 租户内底座和授权模块 |
| `beta_buyer` | 采购员 | BETA / T10002 | 查看 Beta 采购相关菜单 |
| `beta_warehouse` | 仓管员 | BETA / T10002 | 验证 Beta 未授权 WMS、已授权 AI |
| `beta_supplier` | 供应商用户 | BETA / T10002 | 验证供应商角色菜单范围 |

## 7. 已完成页面清单

平台底座可预览页面：

- 平台首页
- 平台概览
- 租户管理
- 套餐管理
- 模块授权
- 用户与组织
- 角色与菜单权限
- 字典管理
- 编码规则
- 文件中心
- 消息中心
- 日志中心，包含操作日志和接口日志展示
- 集成中心占位页
- 数据看板占位页
- 系统设置菜单组

MDM 可预览页面：

- 供应商主数据
- 客户主数据
- 物料/产品主数据
- 工厂、仓库、库区、库位合并展示页
- 单位、条码规则、SN 规则、批次规则合并展示页

业务模块占位页：

- SRM：供应商门户、采购协同、绩效管理
- WMS：仓库作业台、库存管理、出入库管理
- MES：生产工单、工序执行、报工与异常
- QMS、EAM、AI、数据看板均有授权菜单或占位页

## 8. 可正常访问页面清单

已通过浏览器抽检，以下页面不是空白页，能打开并显示标题、表格或占位内容：

| 页面 | 路由 | 检查结果 |
| --- | --- | --- |
| 平台首页 | `#/dashboard` | 可访问，有租户隔离和授权模块概览 |
| 平台概览 | `#/platform/overview` | 可访问，占位说明正常 |
| 租户管理 | `#/tenant/list` | 可访问，表格显示 2 个测试租户 |
| 套餐管理 | `#/tenant/packages` | 可访问，表格显示 4 个套餐 |
| 模块授权 | `#/tenant/modules` | 可访问，超级管理员视角显示 14 条授权记录 |
| 用户与组织 | `#/settings/users` | 可访问，用户与组织分栏表格正常 |
| 角色与菜单权限 | `#/settings/roles` | 可访问，角色权限表格正常 |
| 字典管理 | `#/settings/dictionaries` | 可访问，字典类型表格正常 |
| 编码规则 | `#/settings/coding-rules` | 可访问，租户编码规则表格正常 |
| 文件中心 | `#/settings/files` | 可访问，文件元数据表格正常 |
| 消息中心 | `#/settings/messages` | 可访问，消息表格正常 |
| 操作日志 | `#/settings/logs` | 可访问，操作日志与接口日志分栏显示 |
| 接口日志 | `#/integration/logs` | 可访问，复用日志中心展示 |
| 供应商主数据 | `#/mdm/suppliers` | 可访问，供应商表格正常 |
| 客户主数据 | `#/mdm/customers` | 可访问，客户表格正常 |
| 物料/产品主数据 | `#/mdm/materials` | 可访问，物料字段包含 WMS/SAP/SN/批次兼容字段 |
| 工厂仓库库位 | `#/mdm/warehouses` | 可访问，工厂仓库与库区库位分栏显示 |
| 单位与规则 | `#/mdm/rules` | 可访问，单位和条码/SN/批次规则分栏显示 |

## 9. 存在异常的页面清单

| 页面或能力 | 严重级别 | 问题说明 |
| --- | --- | --- |
| Spring Boot 正式后端启动 | P0 | Java/Maven 不可用，正式后端未启动；Node 预览 API 已可提供健康检查和只读演示接口 |
| 正式登录接口、菜单接口、租户接口、主数据接口 | P0 | Spring Boot 后端未启动，正式接口不能确认运行态可用；预览 API 已完成辅助验证 |
| 数据库初始化与连接 | P0 | 未配置实际数据库连接，SQL 脚本未在真实数据库中执行验证 |
| 新增、编辑、删除、启用、停用、查询按钮 | P1 | 当前前端以表格展示和占位为主，未形成真实 CRUD 操作闭环 |
| 导入、导出、模板下载按钮 | P1 | MDM 页面目前未提供真实导入、导出、模板下载交互 |
| BOM 主数据预留页面 | P1 | SQL 已预留 BOM 表结构，前端菜单中未单独暴露 BOM 页面 |
| MES 相关主数据预留页面 | P1 | SQL 已预留工艺、工作中心、产线、设备等表结构，前端 MDM 菜单未单独暴露 |
| 前端正式认证联调 | P1 | 当前静态前端仍使用本地演示登录；预览 API 和 Spring Boot 雏形均已支持 token 链路，前端正式化时需切换为后端登录 |

## 10. 平台底座检查结果

- 登录页：可正常打开，默认填充 `superadmin/admin123`，演示账号按钮可见。
- 首页：可正常展示当前用户、租户、授权模块和菜单范围。
- 租户管理：可查看两个测试租户，支持列表级预览。
- 套餐管理：基础版、专业版、旗舰版、企业专属版可展示。
- 模块授权：可展示 SRM、WMS、MES、QMS、EAM、数据看板、AI 助手授权状态。
- 用户、组织、角色、菜单：可按角色和租户展示基础数据。
- 字典、编码规则：可按租户展示基础枚举和编码规则。
- 文件中心、消息中心、日志中心：可展示演示数据。
- 权限控制：前端演示层面已按角色和模块授权控制菜单显示。
- 后端权限拦截：因后端未启动，未完成运行态验证。

## 11. MDM 主数据检查结果

- 供应商、客户、物料/产品、工厂、仓库、库区、库位、单位、条码规则、SN 规则、批次规则页面均可访问并展示数据。
- 物料页已包含 WMS 迁移关键字段：产品编码、产品名称、是否管理 SN、是否管理批次、SAP 工厂、SAP 库存地点。
- 仓库页已包含仓库、库区、库位、SAP 工厂、SAP 库存地点、冻结标识、质量限制等字段。
- 规则页已展示单位、条码规则、SN 规则和批次规则。
- SQL 层已预留 BOM、工艺、工作中心、产线、设备等 MES 相关主数据表，但前端未单独开页面。
- 新增、编辑、删除、启用、停用、导入、导出、模板下载尚未形成可操作闭环。

## 12. 租户隔离检查结果

浏览器登录验证：

- `alpha_warehouse` 菜单包含 MDM、WMS、数据看板，不包含 AI。
- `beta_warehouse` 菜单包含 MDM、数据看板、AI，不包含 WMS。
- `alpha_warehouse` 访问物料主数据，仅看到 Alpha 租户物料：
  - `GT3-10KD1R11004`
  - `SP-BMS-001`
- `beta_warehouse` 访问物料主数据，仅看到 Beta 租户物料：
  - `GT3-10KD1R11004`
  - `SP-CABLE-001`
- 相同物料编码 `GT3-10KD1R11004` 在两个租户中均存在，说明演示数据和 DDL 设计支持租户内唯一、租户间可重复。

结论：前端演示数据层和 SQL 设计层的租户隔离成立；后端运行态 SQL 自动追加 `tenant_id` 过滤未验证。

## 13. 权限菜单检查结果

- `superadmin` 可查看平台管理、租户管理、MDM、SRM、WMS、MES、QMS、EAM、集成中心、数据看板、AI、系统设置等全量菜单。
- `alpha_warehouse` 可查看 MDM、WMS、数据看板。
- `beta_warehouse` 可查看 MDM、数据看板、AI，未显示 WMS。
- 这说明模块授权对菜单展示有影响，且租户差异能在前端预览中体现。
- 按钮权限目前未形成真实按钮级操作验证，仍停留在页面展示和权限说明层。

## 14. 当前发现的问题清单

| 编号 | 严重级别 | 问题 | 影响 | 建议 |
| --- | --- | --- | --- | --- |
| 1 | P0 | 当前环境缺少 Java 和 Maven | 后端无法启动，接口无法联调 | 安装 JDK 17+ 和 Maven 3.8+，或提供可用构建运行环境 |
| 2 | P0 | 后端未配置真实数据库 datasource | 无法验证表结构、演示数据、接口查询和 tenant_id 过滤 | 明确 MySQL/PostgreSQL/H2 方案，补充 profile 和初始化说明 |
| 3 | P0 | SQL 未在真实数据库中执行验证 | 无法确认 DDL/DML 与实际数据库兼容性 | 建立本地开发库并执行 foundation + mdm SQL |
| 4 | P1 | MDM 后端接口未运行验证 | 前端 MDM 当前依赖 mock 数据 | 后端启动后补充 MDM Controller/Service/Repository 或临时只读接口 |
| 5 | P1 | CRUD 按钮和导入导出未完成 | 无法做业务操作验收 | SRM 前至少补齐平台底座和 MDM 的基础查询、保存、状态切换接口 |
| 6 | P1 | BOM/MES 主数据前端页面未单独暴露 | 阶段 4 MDM 完整性展示不足 | 在 MDM 中增加预留菜单或明确放入 MES 阶段 |
| 7 | P1 | 前端健康检查曾写死 `localhost` | 在当前预览 API 仅监听 `127.0.0.1` 时可能显示未连接 | 已改为 `127.0.0.1`，当前浏览器验证为 `UP` |

## 15. SRM 开发前必须修复的问题

- 必须解决 Java/Maven 运行环境，确保后端能启动。
- 必须明确并接通开发数据库，至少完成 foundation 和 MDM SQL 初始化。
- 必须验证 `GET /api/platform/health`、登录、菜单、租户、模块授权、MDM 查询接口。
- 必须验证后端运行态 tenant_id 识别与自动数据隔离，避免只依赖前端过滤。
- 已建立阶段 4 Git 基线提交：`91b6b07 chore: establish supply chain SaaS platform baseline`。

## 16. 可以放到后续优化的问题

- MDM 导入、导出、模板下载可在正式数据维护场景前完善。
- 文件中心真实对象存储接入可后置到业务附件场景。
- 消息中心待办、预警、站内信推送可在业务流程接入后扩展。
- BOM、工艺、工作中心、产线等 MES 主数据页面可在 MES 阶段深化，前提是 SRM 不强依赖这些数据。
- UI 细节、列表筛选、多条件查询、分页、批量操作可随着正式后端接口逐步补齐。

## 17. 是否建议进入阶段 5 SRM 模块开发

不建议立即进入阶段 5 SRM 正式业务开发。

当前前端骨架和 MDM 预览已经具备产品评审价值，可以继续做页面走查和菜单结构确认；但后端服务、数据库初始化、接口运行态和 tenant_id 后端隔离尚未验证。SRM 将依赖租户、用户、权限、供应商、物料、编码、文件和日志等底座能力，如果这些能力没有先跑通，进入 SRM 后容易出现接口返工和数据隔离风险。

建议先完成一个短修复迭代：补齐本地 JDK/Maven/数据库环境，启动后端，执行 SQL，验证健康检查、登录、菜单、租户、模块授权和 MDM 基础查询接口。上述 P0 项通过后，再进入 SRM 模块开发更稳妥。

## 18. 2026-07-07 补充修复记录

本轮已补充不进入 SRM 业务的底座修复项：

- 新增统一 API 返回对象雏形：`ApiResult`、`ApiErrorCodes`。
- 新增全局异常处理雏形：`GlobalExceptionHandler`。
- CORS 白名单改为 `PLATFORM_CORS_ALLOWED_ORIGINS` 配置化。
- 新增 `application-dev.yml`、`application-test.yml`、`application-prod.yml`。
- 新增数据库 migration 目录说明。
- 新增 Node 预览 API：`frontend/scripts/preview-api.mjs`。
- 新增 Docker/Nginx 部署骨架：`backend/Dockerfile`、`frontend/Dockerfile`、`deploy/docker-compose.yml`、`deploy/nginx.conf`。
- 新增 `.env.example`。
- 重写根 README，补充前端预览、预览 API、真实后端和 Docker 启动说明。
- 新增 HMAC token 雏形：登录签发 token，请求过滤器优先从 Bearer token 解析租户上下文。
- 新增 foundation schema migration：`backend/sql/migration/V202607071200__platform_foundation_schema.sql`。
- 新增租户数据访问约束文档：`docs/后端租户隔离与数据访问约束.md`。
- 修复前端健康检查地址为 `http://127.0.0.1:8080/api/platform/health`，浏览器首页健康卡片已显示 `UP`。
- 建立 Git 基线提交：`91b6b07 chore: establish supply chain SaaS platform baseline`。

预览 API 已验证：

- `GET http://127.0.0.1:8080/api/platform/health` 返回 200。
- `POST http://127.0.0.1:8080/api/platform/auth/login` 可使用 `superadmin/admin123` 登录。
- `GET /api/platform/tenants` 可返回测试租户。
- `GET /api/platform/mdm/materials` 可按 `X-Tenant-Id` 返回租户内物料。
- `alpha_warehouse` 菜单包含 `wms`，`beta_warehouse` 菜单不包含 `wms`，模块授权隔离验证通过。
- `alpha_warehouse` 登录后仅使用 `Authorization: Bearer <token>` 访问菜单和 MDM，返回 Alpha 租户菜单和物料，token 上下文链路验证通过。

仍需说明：

- 该预览 API 是 Java/Maven 不可用时的验收辅助工具，不替代 Spring Boot 后端。
- 当前机器仍未识别到 `java` 和 `mvn`，Spring Boot 正式后端启动验证仍未完成。
- MySQL 真实数据库和 SQL migration 执行仍未验证。
