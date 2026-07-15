# Preview Mode 与 Real Backend Mode 切换说明

更新日期：2026-07-08

## 目标

Preview Mode 和 Real Backend Mode 并行保留：

- Preview Mode 用于页面验证、业务演示和 mock 数据回归。
- Real Backend Mode 用于 Spring Boot、MySQL、MyBatis、租户隔离和真实接口验证。

## Preview Mode

启动 Preview API：

```powershell
cd frontend
$env:API_PORT='8080'
npm run api
```

启动前端：

```powershell
cd frontend
$env:PORT='5188'
node ./scripts/dev-server.mjs
```

访问：

```text
http://127.0.0.1:5188
```

健康检查：

```text
http://127.0.0.1:8080/api/platform/health
```

当前 Preview API 返回：

- `status`: `UP`
- `mode`: `preview-api`
- `database`: `mock-memory`

## Real Backend Mode

启动后端：

```powershell
cd backend
mvn -pl platform-bootstrap -am install -DskipTests

cd platform-bootstrap
$env:SPRING_PROFILES_ACTIVE='dev'
$env:SERVER_PORT='8081'
$env:PLATFORM_DB_URL='jdbc:mysql://127.0.0.1:3306/supply_chain_saas_dev?useUnicode=true&characterEncoding=UTF-8&connectionCollation=utf8mb4_0900_ai_ci&serverTimezone=Asia/Shanghai&allowPublicKeyRetrieval=true&useSSL=false'
$env:PLATFORM_DB_USER='<mysql-user>'
$env:PLATFORM_DB_PASSWORD='<mysql-password>'
$env:PLATFORM_REDIS_ENABLED='false'
java -jar target\platform-bootstrap-0.1.0-SNAPSHOT.jar
```

访问：

```text
http://127.0.0.1:8081/api/platform/health
```

## 前端切换建议

当前 `frontend/env.js` 默认指向 Preview API：

```javascript
window.__PLATFORM_API_BASE_URL__ = 'http://127.0.0.1:8080/api/platform';
```

SRM API 封装支持通过全局变量覆盖：

```javascript
window.__SRM_API_BASE_URL__ = 'http://127.0.0.1:8081/api/srm';
```

建议新增本地覆盖方式或启动脚本生成 env，不直接把 Preview 地址改死为 Real Backend 地址。

## 切换边界

允许：

- 使用本地环境变量或本地覆盖文件切换 API base。
- 保留 `frontend/scripts/preview-api.mjs`。
- 保留 mock 数据作为回归与演示入口。
- 逐页面从 mock 切换到 API 封装。

禁止：

- 将真实数据库密码提交到 Git。
- 删除 Preview API 或 mock 数据。
- 一次性替换所有 SRM 页面导致回归面失控。
- 信任前端传入的 tenant_id 作为正式权限边界。

## 当前 Real Backend 可用范围

可用：

- 平台健康检查
- 平台登录
- 平台 demo 账号
- 平台基础菜单数据
- SRM dashboard 查询

需整改后再切换页面：

- SRM 供应商列表
- SRM 询价、报价、价格对比
- SRM 采购订单
- SRM 送货通知
- SRM 履约、对账、发票
