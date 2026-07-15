# 中文乱码与 UTF-8 编码修复报告

检查日期：2026-07-09

归档日期：2026-07-15

## 问题现象

- 平台首页、左侧菜单、页面标题和部分卡片说明曾出现典型中文 mojibake 字符。
- 首页欢迎区域曾出现模板字符串损坏，存在将 HTML 片段作为普通文本显示的风险。
- Real Backend 接口在部分 Windows PowerShell 输出中容易出现中文显示异常，需结合响应头和数据库内容判断根因。

## 根因判断

1. 前端源码中曾存在真实 mojibake 文案，主要涉及首页、占位页面、菜单和部分提示文本。
2. 首页欢迎语曾使用易损坏的拼接字符串，应改为结构化模板，避免直接展示 HTML 标签片段。
3. SQL 初始化文件和 mock 数据不是主要乱码来源，数据库字符集以 `utf8mb4` 为基线。
4. 数据库数据未发现整体脏数据，中文样例可正常读取。
5. Real Backend JSON 响应建议显式包含 UTF-8 charset，避免客户端误判。
6. JDBC URL 中 `characterEncoding` 应使用 `UTF-8`，MySQL 排序规则通过 `connectionCollation=utf8mb4_0900_ai_ci` 指定。

## 涉及文件范围

- `frontend/src/main.js`
- `frontend/src/pages/placeholders.js`
- `backend/platform-bootstrap/src/main/resources/application.yml`
- `backend/platform-bootstrap/src/main/resources/application-dev.yml`
- `backend/platform-bootstrap/src/main/resources/application-test.yml`
- `backend/platform-bootstrap/src/main/java/com/supplychain/saas/platform/bootstrap/config/JsonEncodingConfig.java`
- `.env.example`
- `deploy/docker-compose.yml`
- `backend/platform-bootstrap/README.md`
- 多份部署、初始化和启动验证文档

## 修复内容

- 恢复前端品牌、首页、菜单、用户中心、布局配置、健康状态和消息类型等中文文案。
- 将首页欢迎区改为结构化文案，不再把 HTML 标签拼成普通字符串展示。
- 后端补充 servlet UTF-8 编码配置。
- 后端补充 Jackson JSON UTF-8 响应媒体类型配置。
- JDBC URL 统一使用：
  - `characterEncoding=UTF-8`
  - `connectionCollation=utf8mb4_0900_ai_ci`
- SQL 初始化说明补充 `mysql --default-character-set=utf8mb4`。

## 数据库字符集检查结论

- 数据库：`supply_chain_saas_dev`
- 字符集：`utf8mb4`
- 排序规则：`utf8mb4_0900_ai_ci`
- 未执行 `DROP DATABASE`。
- 未覆盖已有演示数据。

## 验证结论

- 前端主要中文文案已恢复。
- Real Backend 健康检查可访问。
- Preview API 可访问。
- WEB 可访问。
- 后续 SRM V1.0 封版中，Real Backend 读写链路已通过，乱码修复相关配置可作为后续开发分支的编码基线继续整理。

## 后续规范

- 源码、SQL、文档统一保存为 UTF-8。
- SQL 导入含中文 seed 数据时使用 `--default-character-set=utf8mb4`。
- MySQL 库、表、字段默认使用 `utf8mb4`。
- 后端 JSON 响应保持 `application/json;charset=UTF-8`。
- 前端页面不要把 HTML 标签拼接为普通字符串后展示。
- Windows PowerShell 中验证中文响应时，应同时检查响应头 charset、数据库原始数据和浏览器显示结果。
