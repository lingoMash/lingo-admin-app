# 贡献指南

感谢参与 lingo-admin-app。提交前请阅读[行为准则](CODE_OF_CONDUCT.md)；安全问题按[安全政策](SECURITY.md)私密报告。

## 开发环境

依赖：Node 20+、npm，以及已启动的 [lingo-admin-backend](https://gitee.com/lingo_mash/lingo-admin-backend)。

```bash
npm install
npm run dev:h5        # H5 调试
npm run dev:mp-weixin # 微信小程序调试
```

真机调试时复制环境示例，把后端地址改成局域网可达地址：

```bash
cp .env.example .env.local
# VITE_API_BASE_URL=http://192.168.1.10:8080
```

后端默认 `http://localhost:8080`，接口前缀 `/api/v1`。H5 调试地址需要加入后端 `[cors].allowed_origins` 与 WebSocket `allowed_origins`。

## 当前范围

已实现请求封装、登录、令牌刷新与本地存储（MS4）。业务页面按需补充；新增页面请同步 `src/pages.json` 与语言包。

## 分支与提交

- 从 `dev` 切出功能分支，PR 目标为 `dev`。
- 提交信息使用 Conventional Commits，例如 `feat(chat): 增加对话页骨架`。
- 所有提交必须签署 DCO：`git commit -s`。

## 提交前门禁

```bash
npm run type-check
npm run build:h5
npm run build:mp-weixin
```

UI 改动请附截图；涉及登录、存储或请求封装的改动，请说明对令牌生命周期与退出登录的影响。

## PR 要求

- 一个 PR 只做一件事；描述写清背景、改动范围、验证方式与影响面。
- 不提交密钥、真实客户数据、内部地址或未公开接口。
- 新增依赖说明用途与许可证；禁止引入 GPL / AGPL 依赖。

## 许可

提交即表示你同意以 [Apache-2.0](LICENSE) 分发该贡献，详见 [NOTICE](NOTICE)。
