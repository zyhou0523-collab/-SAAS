# SRM 截图自动化失败与替代验收说明

## 1. 背景

SRM 封版前验证过程中曾尝试通过浏览器自动化执行截图留痕，但在当前本机环境中存在自动化连接或等待超时现象。

该问题影响截图产物生成，不等同于业务页面不可用。

## 2. 失败性质判断

截图自动化失败归类为 P3 非阻断项。

判断依据：

- 前端 WEB 可以通过 HTTP 访问。
- Real Backend 健康接口返回 `UP`。
- Preview API 健康接口返回 `UP`。
- SRM 多个列表接口可正常返回。
- 当前用户已可在浏览器中打开 `http://127.0.0.1:5188/?srmApiMode=real&v=581#/dashboard`。

## 3. 替代验收路径

当截图自动化不可用时，采用以下替代验收方式：

| 验收项 | 替代方式 |
| --- | --- |
| WEB 可访问 | HTTP 请求 `http://127.0.0.1:5188` 返回 200 |
| 前端编码 | HTML 响应包含 UTF-8 charset |
| Real Backend 可用 | `GET /api/platform/health` 返回 `UP` |
| Preview API 可用 | `GET /api/platform/health` 返回 `UP` |
| SRM 列表页 | 通过接口读取 suppliers、inquiries、purchase-orders、delivery-notices、invoices 等数据 |
| Preview 写链 | 发票 `create -> detail -> update -> void` |
| 数据库保护 | 仅对 Preview mock-memory 执行写链，MySQL 不执行污染性写入 |
| 页面人工验收 | 使用本机浏览器访问 dashboard 和 SRM 菜单页面 |

## 4. 建议人工抽查页面

建议封版前人工打开以下页面：

- `/dashboard`
- `/srm/suppliers/list`
- `/srm/inquiries/list`
- `/srm/quotations/list`
- `/srm/price-compare/list`
- `/srm/purchase-orders/list`
- `/srm/delivery-notices/list`
- `/srm/fulfillment-results/list`
- `/srm/reconciliations/list`
- `/srm/invoices/list`

重点观察：

- 左侧菜单是否渲染。
- 页面标题是否正常。
- 列表是否出现数据。
- 操作按钮是否可见。
- 页面是否有明显中文乱码。
- 页面是否有空白屏或运行时报错。

## 5. 后续处理建议

5.9 可将截图自动化作为增强项处理：

- 固定浏览器自动化启动参数。
- 增加路由加载等待策略。
- 截图失败时保存控制台错误、网络错误和页面 HTML 片段。
- 不再把截图产物作为唯一验收依据。

## 6. 结论

当前截图自动化失败不阻断 5.8.2 收口。

SRM V1.0 封版前仍应保留人工浏览器验收和接口验收双通道，避免因本机自动化环境波动误判业务功能不可用。
