# Calculator maintenance / 计算器维护

| Area / 范围 | Source of truth / 维护位置 |
| --- | --- |
| Cost rules / 成本规则 | [`src/cost.ts`](../src/cost.ts) |
| Dated API rates / API 费率快照 | [`src/api.ts`](../src/api.ts), [README rate table](../README.md#calculation-core) |
| Share state and PNG / 分享参数与图片 | [`src/share.ts`](../src/share.ts), [`src/image.ts`](../src/image.ts) |
| Standalone UI and build / 独立界面与构建 | [`src/browser.ts`](../src/browser.ts), [`web/index.html`](../web/index.html), [`web/calculator.css`](../web/calculator.css), [`scripts/build.mjs`](../scripts/build.mjs) |

Build from a clean checkout with Node.js 26.12.1. Keep `dist/` out of Git and distribute its HTML, CSS, and local modules together when an integration is separately authorized. Changing source here does not update the website's pinned copy. At the website, verify the effective framing headers and MIME types on the real deployment path without changing unrelated routes. See the [English](usage.en.md) and [Chinese](usage.zh-CN.md) guides; record the calculator SHA and, for website checks, the website revision and environment separately.

请在干净的检出目录用 Node.js 26.12.1 构建，不提交 `dist/`。接入获单独授权后，一起复制 HTML、CSS 和本地模块，保留相对路径。计算器仓库更新不会自动更新主站固定版本；应在实际服务层核对专用路径的响应头与资源类型，不扩大其他路由的嵌入权限。

This repository documents only the calculator portion of T49. It does not close the three-repository requirement or serve as T35 main-site acceptance. / 本仓仅覆盖 T49 计算器分项，不代表三仓验收通过，也不替代 T35 主站接入验收。
