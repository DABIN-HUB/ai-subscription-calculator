# ai-subscription-calculator
星核AI商城｜免费 AI 订阅成本计算器与可嵌入组件 · Embeddable subscription cost calculator

## Development status

The dependency-free TypeScript core is at [`src/cost.ts`](src/cost.ts). `parseMonthlyCnyMinor` converts a user-entered CNY monthly price to integer cents. `estimateMinor` multiplies a valid monthly amount by 1–60 months, assuming a constant price. Both return `null` for invalid input. They do not fetch prices, calculate fees, or perform currency conversion. The standalone UI, embeds and storefront integration are not yet delivered.
