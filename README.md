# ai-subscription-calculator
[简体中文](README.zh-CN.md) · [StarCore AI Store / 星核 AI 商城](https://www.reisun.cn/ai/)

Compare the cost of AI subscriptions before you buy. Enter prices and known monthly fees yourself, compare totals over the same period, and share or export the result. The calculator runs locally in your browser; it does not look up subscription prices or require an account. This development branch is not a release announcement or evidence of a main-site deployment.

## Quick start

From the repository root, use Node.js 26.12.1 and Python 3 (or another static HTTP server):

```sh
node scripts/build.mjs
python -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Open `http://127.0.0.1:8080/`. No backend or npm install is required.

## What you can compare

- Compare 2–8 plans over 1, 3, 6, or 12 months in one currency (CNY, USD, or PHP) and on one price basis (base or all-in). Region is a label, not a currency conversion.
- Estimate API usage separately using monthly input and output token counts. Subscription allowances are not equivalent to API usage.
- Restore a scenario from a share link, export results as PNG, or copy an iframe snippet. The interface supports Chinese and English and light/dark themes.

Try the [worked example](examples/README.md) to compare two fictional fee-inclusive plans. Subscription prices and fees come from your own comparable quotes; the optional API rates are recorded from provider pages as dated snapshots, not fetched live. Estimates are not checkout or renewal quotes.

## Documentation

[Usage and pinned integration](docs/usage.en.md) · [中文使用与接入说明](docs/usage.zh-CN.md) · [Maintenance](docs/maintenance.md) · [Verification checklist](tests/README.md) · [Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md) · [Security](SECURITY.md)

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
