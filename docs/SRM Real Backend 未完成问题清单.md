# SRM Real Backend 未完成问题清单

## P0

| 问题 | 影响 | 建议 |
| --- | --- | --- |
| 前端页面仍大多使用 mock-memory 数据 | WEB 页面正常不代表已完全用 8081 真实接口渲染 | 5.7 第一优先级逐页接入 `frontend/src/api/srm/*` |
| 详情 VO 明细集合未完全装配 | 详情页只能稳定返回头信息，明细 tab/子表真实数据不完整 | 使用 nested select 或 service 聚合补齐 |
| 统一分页未落地 | 列表接口不符合最终商用列表规范 | 增加 PageResult 与前后端适配 |

## P1

| 问题 | 影响 | 建议 |
| --- | --- | --- |
| `srm_supplier_profile` 与 `mdm_supplier` 演示数据引用不完整 | 部分供应商 code/name 返回 null | 补齐 seed 数据或修正 supplier_id 引用 |
| 状态名称当前多为 code 兼容显示 | 页面展示不够业务化 | 接入平台字典或 mapper 字典翻译 |
| supplierScoped 专项未完整验证 | 供应商门户真实隔离仍缺安全用例 | 增加 `X-Data-Scope: SUPPLIER` 用例和 token claims 解析 |

## P2

| 问题 | 影响 | 建议 |
| --- | --- | --- |
| Java 版本为 26.0.1 | 项目按 Spring Boot 3.3 / Java 17 基线更稳 | 商用部署建议固定 JDK 17 或 21 LTS |
| Maven 在沙箱内无法联网 | 自动构建需要授权网络 | 保留本机 Maven 仓库缓存或配置企业镜像 |
| Docker Mode 本轮未验证 | 容器化运行态未知 | 后续单独跑 docker-compose 验证 |

## 当前可继续方向

可以继续进入 5.7，但建议 5.7 命名为“SRM 前端真实 API 接入与分页/详情装配”，不要先扩展新业务范围。

