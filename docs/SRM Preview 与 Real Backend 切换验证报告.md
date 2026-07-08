# SRM Preview 与 Real Backend 切换验证报告

## 地址

- WEB：`http://127.0.0.1:5188`
- Preview API：`http://127.0.0.1:8080`
- Real Backend API：`http://127.0.0.1:8081`

## 切换方式

- Real Backend：`http://127.0.0.1:5188/?srmApiMode=real#/srm/inquiries/list`
- Preview：`http://127.0.0.1:5188/?srmApiMode=preview#/srm/inquiries/list`
- 也可设置 `window.__SRM_API_BASE_URL__` 覆盖 SRM API baseURL。

## 验证

- Preview health：UP，数据库 `mock-memory`。
- Real Backend health：UP，连接 MySQL `supply_chain_saas_dev`。
- 浏览器页面不白屏，分页控件可见。

## 待复核

浏览器当前保留 superadmin 会话，SRM 列表显示 0 条；需清理 session 或切换 `alpha_buyer/admin123` 验证租户真实数据展示。
