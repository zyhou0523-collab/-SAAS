# SRM 历史未提交文件归类报告

## 1. 背景

5.8.2 收口前，工作区存在一批历史未提交文件。它们与本轮 Preview 发票写链修复不完全同源，不能直接混入本次提交。

本报告仅做归类和后续处理建议，不代表这些历史改动已经通过封版验收。

## 2. 当前历史未提交文件

历史未提交文件包括：

- `.env.example`
- `backend/platform-bootstrap/README.md`
- `backend/platform-bootstrap/src/main/resources/application-dev.yml`
- `backend/platform-bootstrap/src/main/resources/application-test.yml`
- `backend/platform-bootstrap/src/main/resources/application.yml`
- `deploy/docker-compose.yml`
- `docs/MySQL 初始化验证报告.md`
- `docs/Preview Mode 与 Real Backend Mode 切换说明.md`
- `docs/平台数据库初始化 SQL 说明.md`
- `docs/服务器部署准备说明.md`
- `docs/本地开发环境安装说明.md`
- `docs/正式后端启动验证报告.md`
- `docs/阶段5.6.11 自动测试与验证报告.md`
- `docs/阶段5.6.9 Real Backend Mode 启动验证报告.md`
- `backend/platform-bootstrap/src/main/java/com/supplychain/saas/platform/bootstrap/config/JsonEncodingConfig.java`
- `docs/FIX_ENCODING_AND_MOJIBAKE_REPORT.md`

## 3. 分类标准

| 分类 | 含义 |
| --- | --- |
| A | 5.9 必须纳入提交范围 |
| B | 可纳入，但需要确认来源、风险和敏感信息 |
| C | 历史报告或过程文档，可归档或单独提交 |
| D | 不应提交的构建产物、依赖、临时文件 |
| E | 需要人工确认后再决定 |

## 4. 归类结果

### 4.1 A 类：5.9 必须纳入

当前不建议直接把任何历史未提交文件标记为 A 类。

原因：

- 文件来源跨越多个阶段。
- 其中包含运行配置、Docker、环境文档、编码修复等不同主题。
- 未经过本轮敏感信息扫描与差异审阅。

### 4.2 B 类：可纳入但需确认

以下文件可能属于 5.9 发布基线，但提交前必须逐文件审阅：

- `.env.example`
- `backend/platform-bootstrap/src/main/resources/application-dev.yml`
- `backend/platform-bootstrap/src/main/resources/application-test.yml`
- `backend/platform-bootstrap/src/main/resources/application.yml`
- `deploy/docker-compose.yml`
- `backend/platform-bootstrap/src/main/java/com/supplychain/saas/platform/bootstrap/config/JsonEncodingConfig.java`
- `docs/FIX_ENCODING_AND_MOJIBAKE_REPORT.md`

建议处理：

- 确认是否含真实账号、密码、Token、内网地址。
- 确认配置是否适用于本地、测试、生产不同环境。
- 确认 `JsonEncodingConfig.java` 是否已经通过后端编译和接口编码验证。

### 4.3 C 类：历史报告或过程文档

以下文件更像历史阶段报告，可单独归档或做文档提交：

- `backend/platform-bootstrap/README.md`
- `docs/MySQL 初始化验证报告.md`
- `docs/Preview Mode 与 Real Backend Mode 切换说明.md`
- `docs/平台数据库初始化 SQL 说明.md`
- `docs/服务器部署准备说明.md`
- `docs/本地开发环境安装说明.md`
- `docs/正式后端启动验证报告.md`
- `docs/阶段5.6.11 自动测试与验证报告.md`
- `docs/阶段5.6.9 Real Backend Mode 启动验证报告.md`

建议处理：

- 如果作为项目交付文档，应集中提交。
- 如果只是本机验证记录，应归档到阶段验收目录。
- 不建议混入 5.8.2 P2 收口提交。

### 4.4 D 类：不应提交文件

当前工作区状态中未发现典型不应提交产物，例如：

- `node_modules`
- `dist`
- `target`
- `.log`
- 临时截图目录
- 本地数据库 dump

后续提交前仍应重新检查。

### 4.5 E 类：需要人工确认

以下文件建议人工确认后再决定：

- `.env.example`
- 所有 `application*.yml`
- `deploy/docker-compose.yml`
- `JsonEncodingConfig.java`
- `FIX_ENCODING_AND_MOJIBAKE_REPORT.md`

原因：

- 它们可能改变运行基线。
- 它们可能涉及环境变量、连接串、编码配置或部署策略。
- 它们可能属于上一轮中文乱码专项修复，不应自动归入 5.8.2。

## 5. 5.8.2 本轮提交范围建议

本轮只提交：

- Preview 发票写链修复。
- 5.8.2 收口相关报告。

不提交：

- 历史配置改动。
- Docker 改动。
- 旧阶段报告。
- 编码专项历史改动。

## 6. 5.9 提交范围建议

5.9 可按以下顺序处理历史文件：

1. 先审阅 B/E 类配置和编码文件，确认是否进入发布基线。
2. 对配置文件执行敏感信息扫描。
3. 对 `JsonEncodingConfig.java` 执行后端编译和接口响应编码验证。
4. 将 C 类文档按阶段归档后单独提交。
5. 保持 D 类文件不入库。

## 7. 结论

历史未提交文件不能自动混入 5.8.2 提交。

本轮应保持提交范围干净，只把明确属于 P2 收口的代码修复与报告纳入提交。
