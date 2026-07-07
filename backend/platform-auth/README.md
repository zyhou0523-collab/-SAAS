# platform-auth

认证与登录模块。

## 模块定位

- 负责登录、登出、Token 生命周期、第三方登录接入预留。
- 后续可对接 Spring Security、Sa-Token、OAuth2/OIDC 或企业微信等身份源。

## 边界约束

- 不维护菜单、角色、数据权限细节，这些归属 `platform-permission`。
- 不承载租户资料主数据，这些归属 `platform-tenant`。

## 后续扩展

- `api`：登录、刷新 Token、退出接口。
- `application`：认证流程编排。
- `domain`：登录身份、凭证、会话模型。
- `infrastructure`：JWT、缓存、第三方身份源适配。

