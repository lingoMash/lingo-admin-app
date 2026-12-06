# lingo-admin-app

**The mobile client for lingo-admin.** Built with uni-app and Vue 3, sharing the same data-permission, tool-call, and agent-permission authorization chain as the PC admin and backend.

[![License](https://img.shields.io/badge/license-Apache--2.0-blue)](LICENSE)
[![Status](https://img.shields.io/badge/status-pre--release-orange)](ROADMAP.md)
[![uni-app](https://img.shields.io/badge/uni-app-Vue%203-2b9939)](https://uniapp.dcloud.net.cn/)

Public repositories: [backend](https://github.com/LingoMash/lingo-admin-backend) · [PC admin](https://github.com/LingoMash/lingo-admin-pc) · this repository (mobile).

[English](README.md) | [中文](README.zh.md)

> If this project helps you, please consider giving it a star — it helps more teams find it.

## Status

Request wrapping, login, token refresh, and local storage are implemented (MS4). Business pages will be added incrementally; feature parity across all clients is not yet promised.

## Quick start

Requires Node 20+ and npm:

```bash
npm install
npm run dev:h5
```

The H5 dev server defaults to <http://localhost:5173> (check the uni output). The backend defaults to `http://localhost:8080` with the `/api/v1` prefix.

For device or LAN debugging, copy the environment example and point it to a reachable backend:

```bash
cp .env.example .env.local
# edit VITE_API_BASE_URL, for example http://192.168.1.10:8080
```

For backend setup, see [lingo-admin-backend](https://github.com/LingoMash/lingo-admin-backend). The initial `admin` password comes from the backend `INITIAL_ADMIN_PASSWORD`; if unset, the backend prints a random one once at first startup. The first login is forced to change the password.

## Build

```bash
npm run build:h5
npm run build:mp-weixin
npm run type-check
```

The WeChat Mini Program output is written to `dist/build/mp-weixin`. For the native app, open this directory in HBuilderX to run or cloud-build.

## WeChat Mini Program

H5 (`npm run build:h5` / `npm run dev:h5`) runs in a browser and only needs backend CORS configuration, whereas the WeChat Mini Program (`npm run build:mp-weixin`) requires WeChat DevTools and Mini Program appid/domain setup:

- **Tooling & AppID:** Install [WeChat DevTools](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html). Set your `mp-weixin.appid` in `src/manifest.json` (use a test/sandbox AppID for local development; never commit real AppIDs or secrets).
- **Build & Open:** Run `npm run build:mp-weixin`, then import `dist/build/mp-weixin` in WeChat DevTools.
- **Local LAN Debugging:** Point the API base URL to your LAN IP (for example `http://192.168.1.100:8080`, not `localhost`) and enable **Details → Local Settings → Does not verify valid domain names** in WeChat DevTools.
- **Common Errors:**
  - *`request:fail url not in domain list`*: Add your API and WebSocket domains to the WeChat Mini Program admin console (`request` / `socket` legal domains), or disable domain verification in DevTools for local testing.
  - *CORS errors in H5 vs. Mini Program*: H5 requires `[cors].allowed_origins` on the backend; Mini Program requests do not send browser `Origin` headers, so they are governed by WeChat's domain whitelist rather than CORS.

## Pairing with the backend

- The mobile client only calls the backend REST and WebSocket APIs; it does not contain backend business code.
- When payload encryption is enabled on the backend, the mobile client must use the same SM2 public key configuration as the PC admin. The current client is developed against the backend defaults.
- The backend `[cors].allowed_origins` and WebSocket `allowed_origins` must include the H5 dev origin (for example `http://localhost:5173`).

## License

Apache-2.0. See [LICENSE](LICENSE) and [NOTICE](NOTICE).
