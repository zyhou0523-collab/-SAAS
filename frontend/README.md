# Frontend

供应链 SaaS 平台前端骨架。

## 当前定位

- 不引入第三方依赖，先保证可启动、可展示整体导航结构。
- 使用 Hash 路由模拟登录、首页和模块占位页面。
- 后续可替换为 Vue3 + Vite + Pinia + Element Plus，并接入若依/RuoYi 风格权限菜单。

## 启动

```bash
npm run dev
```

如默认端口被占用，可在 PowerShell 中指定端口：

```powershell
$env:PORT=5188
npm run dev
```

访问：

```text
http://127.0.0.1:5188
```

## API 地址配置

本地预览默认读取 `env.js`：

```javascript
window.__PLATFORM_API_BASE_URL__ = 'http://127.0.0.1:8080/api/platform';
```

Docker/Nginx 同源部署会在镜像中覆盖为：

```javascript
window.__PLATFORM_API_BASE_URL__ = '/api/platform';
```

阶段 4.7 已补充无密钥环境文件：

- `.env.development`：本地预览 API 地址和 mock-memory 标记。
- `.env.production`：Nginx 同源 `/api/platform` 地址。

当前原生预览仍以 `env.js` 为准，`.env.*` 主要用于后续 Vue/Vite 化或部署脚本对齐。

## 结构

```text
src/
  config/menu.js      一级菜单与二级菜单规划
  config/routes.js    路由元数据
  pages/placeholders.js
  main.js             简单路由和布局渲染
  styles.css          基础样式
  ../env.js           本地 API 地址覆盖
```
