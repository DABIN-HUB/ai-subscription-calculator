# AI 订阅成本计算器

[English](README.md) · [星核 AI 商城](https://www.reisun.cn/ai/)

购买前，输入自行核对的月价和已知费用，比较同一周期内的订阅总成本。计算在浏览器本地完成，不需要账号，不自动查询订阅价格。当前为开发分支，不代表正式发布或主站已上线。

## 快速开始

使用 Node.js 26.12.1 和 Python 3（或其他静态 HTTP 服务器），在仓库根目录运行：

```sh
node scripts/build.mjs
python -m http.server 8080 --bind 127.0.0.1 --directory dist
```

打开 `http://127.0.0.1:8080/`。无需启动后端或安装 npm 依赖。

## 功能与数据来源

- 按 1、3、6 或 12 个月，比较 2–8 个同币种（CNY、USD 或 PHP）、同口径（基础或含费）的方案。地区只是标识，不自动换汇。
- 分别输入每月输入和输出 Token 数估算 API 用量费用；订阅额度与 API 用量不等价。
- 支持分享链接恢复、PNG 导出和复制 iframe 代码，可切换中英文及浅色、深色主题。

可用[虚构方案示例](examples/README.md)复现两种含费月价的比较。订阅月价与费用由使用者自行核对、输入；可选 API 费率来自[官方价格页面的带日期快照](README.md#calculation-core)，不实时读取。估算不代表结算或续费报价。

## 文档

[使用与固定版本接入](docs/usage.zh-CN.md) · [English usage guide](docs/usage.en.md) · [维护说明](docs/maintenance.md) · [验证清单](tests/README.md) · [参与维护](CONTRIBUTING.md) · [变更记录](CHANGELOG.md) · [安全报告](SECURITY.md)
