# 计算器使用和接入说明

## 独立运行

使用 Node.js 26.12.1 复现构建。无需安装 npm 依赖、运行 Astro、提供 API 密钥或启动后端。在新检出的计算器仓库执行：

```sh
node scripts/build.mjs
python -m http.server 8080 --bind 127.0.0.1 --directory dist
```

打开 `http://127.0.0.1:8080/`。请通过 HTTP(S) 访问，不要直接双击 HTML；自动复制需要 HTTPS 或本地回环环境，否则可手动复制已选中的文本。

## 比较、分享和导出

- 选择同一结算币种（CNY、USD 或 PHP）、同一价格口径，以及 1、3、6 或 12 个月，填写 2–8 个自行核对的月价。地区只是标识，不会换汇。不要直接比较资格或服务条件不同的报价。
- 在含费口径下，可另填已知的固定月费。若输入价格已含全部费用，额外月费填零。计算假设月价不变，不代表续费或结算报价。
- 可选 API 模型，并分别输入每月输入、输出 Token。费率是注明日期的官方价格快照，不是实时价格。只有 USD 基础订阅价会显示与 API 的差额；不会把订阅额度换算为 API Token。
- 有效结果可复制分享链接或下载 PNG。分享链接的片段含可读取的计算参数，不加密；只分享愿意公开的估算场景。页面不收集或上传姓名、凭据、提示词和账单详情。

## 主站固定版本接入

1. 在新检出的计算器仓库切到提交 `3c632d8da76751927dd9265b9634a230373ffc1c`，不要直接使用会变化的分支头。用 Node.js 26.12.1 执行 `node scripts/build.mjs`。将 `dist/` 内的 `index.html`、`calculator.css`、`assets/*.js` 一起放到主站 `public/ai/embed/calculator/`，保持相对路径。
2. 在 `src/pages/ai/tools/cost.astro` 增加可见入口 `/ai/embed/calculator/`（保留尾部斜杠）。保留原成本工具、目录输入和价格说明，不另建与静态页冲突的 Astro 路由。
3. 核对实际服务层的响应头。如需允许嵌入，只对 `/ai/embed/calculator/` 及可直接访问的 `/ai/embed/calculator/index.html` 配置允许的 HTTPS 上级来源。按实际环境检查 `nginx/hot-publish.conf` 或 `nginx/nginx.conf`、支持 `public/_headers` 的平台，以及上游代理。只在专用页处理冲突的 `X-Frame-Options` 或 `frame-ancestors`，不得放宽全站规则。不能用 HTML meta 替代 `frame-ancestors` 响应头。
4. 构建主站，确认入口、模块/CSS 类型及未涉及路由的原有安全策略。用预览站中复制的 iframe 代码，在获准的另一来源测试 320 px 与桌面宽度，以及语言、主题、计算、分享恢复、下载和复制。自动复制也受嵌入网站权限策略影响；保留手动复制。宿主可调 iframe 高度，页面内容可以滚动。

计算器构建不会配置服务端响应头，也不会发布任何站点。
