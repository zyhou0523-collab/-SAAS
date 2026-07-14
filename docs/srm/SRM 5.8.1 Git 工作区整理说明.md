# SRM 5.8.1 Git 工作区整理说明

日期：2026-07-14

## 当前分支

```text
codex/srm-stage5.7-supplier-portal
```

当前 HEAD：

```text
e43f92ebb73af934e4159d35f323e2d4360942df
```

## index.lock 检查

- 未发现正在运行的 `git` 进程。
- `.git/index.lock` 不存在。
- 因此当前问题不是残留锁文件。
- `git add` 失败的直接原因是无法在 `.git` 下创建 `index.lock`，表现为 `Permission denied`。

## 权限判断

`.git` 目录可读，但当前环境对 `.git` 写入受限。此前 `git add` 提权授权审核超时，未能完成暂存。

未执行以下危险操作：

- 未删除 `.git/index`。
- 未删除 `.git` 目录。
- 未执行 `git reset`。
- 未执行 `git clean`。
- 未删除历史未确认文件。

## 文件分组

### A. 5.8 范围文件

- `frontend/scripts/preview-api.mjs`
- `docs/srm/SRM Preview Mode 验证报告.md`
- `docs/srm/SRM V1.0 全链路联调验证报告.md`
- `docs/srm/SRM Real Backend Mode 验证报告.md`
- `docs/srm/SRM MySQL 数据验证报告.md`
- `docs/srm/SRM 接口 200-500 清单.md`
- `docs/srm/SRM 前端真实接口切换说明.md`
- `docs/srm/SRM 全链路问题清单.md`
- `docs/srm/SRM V1.0 是否具备封版条件评估.md`
- `docs/srm/SRM 独立模块验收测试用例.md`
- `docs/srm/SRM 与 WMS-MES-OA 解耦验证报告.md`

### B. 5.8.1 范围文件

- `docs/srm/SRM V1.0 封版前截图级验收报告.md`
- `docs/srm/SRM 写操作沙箱回归报告.md`
- `docs/srm/SRM Preview API 价格对比修复收口说明.md`
- `docs/srm/SRM 5.8.1 Git 工作区整理说明.md`
- `docs/srm/SRM 5.8.1 是否进入5.9判断报告.md`

### C. 历史遗留或未确认文件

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

## 提交建议

只提交 A/B 范围文件，不提交 C 类历史遗留文件。

建议提交信息：

```text
test: finalize SRM 5.8 validation with screenshot and sandbox checks
```
