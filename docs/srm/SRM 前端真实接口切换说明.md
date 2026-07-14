# SRM 前端真实接口切换说明

## Real Backend Mode

访问地址示例：

```text
http://127.0.0.1:5188/?srmApiMode=real&v=58#/dashboard
```

前端通过 `srmApiMode=real` 切换到真实后端 API，当前真实后端地址为：

```text
http://127.0.0.1:8081
```

## Preview Mode

访问地址示例：

```text
http://127.0.0.1:5188/#/dashboard
```

默认 Preview API 地址为：

```text
http://127.0.0.1:8080
```

本轮由于 8080 旧进程未能自动停止，使用以下临时端口回归已修复的 Preview API：

```text
http://127.0.0.1:18080
```

重启命令：

```bash
cd frontend
npm run api
```

如需指定端口：

```powershell
$env:API_PORT='18080'
npm run api
```

## 前端资源验证

以下资源均返回 200 且 `charset=utf-8`：

- `/`
- `/src/main.js`
- `/src/views/srm/dashboard.js`
- `/src/views/srm/suppliers.js`
- `/src/views/srm/sourcing.js`
- `/src/views/srm/purchase-orders.js`
- `/src/views/srm/delivery-notices.js`
- `/src/views/srm/fulfillment-settlement.js`
- `/src/views/srm/supplier-portal.js`
