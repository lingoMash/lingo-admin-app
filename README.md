# lingo-admin-app

**lingo-admin 的移动端。** 基于 uni-app / Vue 3，与 PC 端共用同一条后端 API 与角色授权边界。

[![License](https://img.shields.io/badge/license-Apache--2.0-blue)](LICENSE)
[![Status](https://img.shields.io/badge/status-pre--release-orange)](ROADMAP.md)
[![uni-app](https://img.shields.io/badge/uni-app-Vue%203-2b9939)](https://uniapp.dcloud.net.cn/)

公开代码仓：[后端](https://gitee.com/lingo_mash/lingo-admin-backend) · [PC 管理端](https://gitee.com/lingo_mash/lingo-admin-pc) · 本仓（移动端）。产品主仓为私有仓，不对外发布。

## 当前状态

已实现请求封装、登录、令牌刷新与本地存储（MS4）。业务页面按需补充；当前不承诺「三端功能对等」。

## 快速开始

需要 Node 20+ 与 npm：

```bash
npm install
npm run dev:h5
```

H5 默认访问 <http://localhost:5173>（以 uni 输出为准）。后端默认地址为 `http://localhost:8080`，接口前缀 `/api/v1`。

真机或局域网调试时，复制环境示例并改成后端可达地址：

```bash
cp .env.example .env.local
# 编辑 VITE_API_BASE_URL，例如 http://192.168.1.10:8080
```

后端启动步骤见 [lingo-admin-backend](https://gitee.com/lingo_mash/lingo-admin-backend)。首次登录 `admin / admin123` 会强制改密。

## 构建

```bash
npm run build:h5
npm run build:mp-weixin
npm run type-check
```

微信小程序产物在 `dist/build/mp-weixin`；App 端请使用 HBuilderX 打开本目录后运行或云打包。

## 与后端配对

- 移动端只调用后端 REST 与 WebSocket，不包含业务后端代码。
- 后端开启报文加密时，移动端需要与 PC 使用同一套 SM2 公钥配置；当前移动端默认按后端配置联调。
- 后端 `[cors].allowed_origins` 与 WebSocket `allowed_origins` 需包含 H5 调试地址（如 `http://localhost:5173`）。

## 参与贡献

- [CONTRIBUTING.md](CONTRIBUTING.md)：开发环境、提交规范与门禁。
- [SECURITY.md](SECURITY.md)：私密报告安全漏洞。
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)：社区行为准则。
- [ROADMAP.md](ROADMAP.md) · [CHANGELOG.md](CHANGELOG.md)

## 许可

Apache-2.0，详见 [LICENSE](LICENSE) 与 [NOTICE](NOTICE)。

## English

**The mobile client for lingo-admin.** Built with uni-app and Vue 3, sharing the same backend API and authorization boundaries as the PC admin.

Request wrapping, login, token refresh, and local storage are implemented; business pages will be added incrementally. Requires Node 20+ and npm:

```bash
npm install
npm run dev:h5
```

The backend defaults to `http://localhost:8080`; override `VITE_API_BASE_URL` in `.env.local` for device debugging. See [CONTRIBUTING.md](CONTRIBUTING.md) for details.
