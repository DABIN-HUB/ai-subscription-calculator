# ai-subscription-calculator
星核AI商城｜免费 AI 订阅成本计算器与可嵌入组件 · Embeddable subscription cost calculator

## Standalone calculator / 独立计算器

[English usage and integration guide](docs/usage.en.md) · [中文使用与接入说明](docs/usage.zh-CN.md)

Build with `node scripts/build.mjs` on Node.js 26.12.1. Serve `dist/` with any static HTTP server. No backend, account, or npm install is required. The main-site deployment is managed separately.

## Calculation core

The dependency-free TypeScript core is at [`src/cost.ts`](src/cost.ts). `parseMonthlyCnyMinor` converts a user-entered CNY monthly price to integer cents. `estimateMinor` multiplies a valid monthly amount by 1–60 months, assuming a constant price. Both return `null` for invalid input. These two functions do not fetch prices, calculate fees, or perform currency conversion.

`compareMonthlyCnyPlans` accepts two or more independently identified monthly plans and returns each total and its difference from the lowest total, preserving input order and equal-price plans. Submit only comparable prices in CNY cents with the same fee basis: the core has no way to verify eligibility, taxes, delivery terms, or currencies supplied by the caller.

`estimateStandardPeriods` projects the same monthly charge over 1, 3, 6 and 12 months. Those totals are estimates, not confirmed quarterly or annual offers, and include no automatic discount.

`compareRegionalPlans` compares manually sourced prices across CN, US, PH and other regions without assuming region implies currency. Every row must use the same currency (CNY, USD or PHP) and the same basis (`base` or `all-in`). It returns per-plan differences from the lowest price over the same period, or `null` for inconsistent inputs. No live rates, currency conversion or price lookup.

`parseAmountMinor` parses a nonnegative decimal amount in any of the supported two-decimal currencies. `monthlyWithFeeMinor` takes a positive base price and a nonnegative, fixed monthly fee in the same currency's minor units; add taxes or other recurring charges only if you know them. For an already all-in price, enter zero additional fee. Excess precision, negative fees and totals above 1,000,000 currency units are rejected.

`estimateApiCost` estimates standard uncached first-party Claude API usage in USD, with separate monthly input and output token counts. The result uses integer millionths of one USD. API and subscription do not confer equivalent access; there is no token conversion from subscription quotas. `apiDifferenceMicroUsd` only calculates a difference against a USD base subscription for the same period. No bill, taxes, cache, batch or tool charges are predicted.

| First-party price snapshot (2026-12-24) | USD/million input | USD/million output |
| --- | ---: | ---: |
| [Claude Sonnet 5.6, Pricing](https://platform.claude.com/docs/en/models/sonnet-5-6/overview#pricing) | 2 | 10 |
| [Claude Sonnet 4.6, Pricing](https://platform.claude.com/docs/en/models/sonnet-4-6/overview#pricing) | 3 | 15 |
