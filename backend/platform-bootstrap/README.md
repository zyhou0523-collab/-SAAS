# platform-bootstrap

应用启动与模块装配层。

## 职责

- 承载 Spring Boot 启动类。
- 聚合平台能力模块与业务域模块。
- 暴露平台级基础接口，例如健康检查。
- 放置应用级配置、CORS、过滤器、异常处理等横切装配。

## 当前占位

- `PlatformBootstrapApplication`：应用入口。
- `PlatformHealthController`：平台健康检查接口。
- `CorsConfig`：本地前后端联调跨域配置。
- `OpenApiConfig`：Swagger/OpenAPI 文档入口预留。
- `application-preview.yml`：不依赖数据库的正式后端预览 profile。
- `application-dev.yml`：MySQL/Redis 本地开发 profile。
- `application-prod.yml`：生产环境 profile，要求显式提供数据库、Redis、token secret、文件目录和日志目录。

## 启动模式

无数据库预览：

```powershell
mvn -pl platform-bootstrap -am spring-boot:run
```

MySQL 开发联调：

```powershell
$env:SPRING_PROFILES_ACTIVE='dev'
$env:PLATFORM_DB_URL='jdbc:mysql://localhost:3306/supply_chain_saas?useUnicode=true&characterEncoding=UTF-8&connectionCollation=utf8mb4_0900_ai_ci&serverTimezone=Asia/Shanghai&allowPublicKeyRetrieval=true&useSSL=false'
$env:PLATFORM_DB_USER='root'
$env:PLATFORM_DB_PASSWORD='change-me-local'
mvn -pl platform-bootstrap -am spring-boot:run
```

当前检查环境未识别到 `java` 和 `mvn`，上述命令尚未完成运行态验证。
