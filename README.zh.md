# lingo-admin-app

**lingo-admin 的移动端。** 基于 uni-app / Vue 3，与 PC、后端共用同一条数据权限、工具调用与 Agent 权限授权链。

[![License](https://img.shields.io/badge/license-Apache--2.0-blue)](LICENSE)
[![Status](https://img.shields.io/badge/status-pre--release-orange)](ROADMAP.md)
[![uni-app](https://img.shields.io/badge/uni-app-Vue%203-2b9939)](https://uniapp.dcloud.net.cn/)

公开代码仓：[后端](https://gitee.com/lingo_mash/lingo-admin-backend) · [PC 管理端](https://gitee.com/lingo_mash/lingo-admin-pc) · 本仓（移动端）。

[English](README.md) | [中文](README.zh.md)

> 如果这个项目对你有帮助，欢迎点一个 Star，让更多团队发现它。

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

后端启动步骤见 [lingo-admin-backend](https://gitee.com/lingo_mash/lingo-admin-backend)。初始管理员 `admin` 的口令来自后端 `INITIAL_ADMIN_PASSWORD`；未设置时后端会在首次启动日志中随机生成并打印一次。首次登录会强制改密。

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

## 许可

Apache-2.0，详见 [LICENSE](LICENSE) 与 [NOTICE](NOTICE)。
