# Verification checklist / 验证清单

This repository has no packaged automated test runner. Use the existing build and the manual smoke checks below; do not record unchecked steps as passed. / 本仓未配置自动化测试运行器；使用现有构建与下列手动检查，未执行项不可记为通过。

From a clean checkout, record the commit SHA, then run with Node.js 26.12.1 in a POSIX shell (Git Bash on Windows):

```sh
node scripts/build.mjs
for file in dist/assets/*.js; do node --check "$file" || exit; done
python -m http.server 8080 --bind 127.0.0.1 --directory dist
```

1. Open `http://127.0.0.1:8080/`. Check that the page and its local CSS and JS load without a backend. / 检查页面与本地静态资源加载，不依赖后端。
2. Run the [sample](../examples/README.md) and confirm USD 66.00 and USD 75.00, with USD 9.00 difference for plan 2. Clear a price and confirm sharing and export are disabled. / 核对示例合计、差额和空输入时的禁用状态。
3. Restore the sample from its share link; check the PNG download opens. Switch languages and light/dark themes at 320 px and desktop widths. Try copying the iframe snippet and confirm manual copying remains possible if the browser denies clipboard access. / 核对分享恢复、PNG、双语、主题、移动及桌面布局，以及复制失败时的手动方式。
4. For a separately authorized website integration, follow the [pinned integration guide](../docs/usage.en.md#integrate-the-pinned-build-on-the-main-site). Record the actual host headers and cross-origin iframe result separately from the standalone checks. / 主站有单独授权时检查有效响应头与跨来源嵌入，不以独立演示代替主站验收。
