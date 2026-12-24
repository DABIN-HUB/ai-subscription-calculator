import { estimateMinor, type Currency, type PriceBasis } from './cost.ts';

export const apiRates = {
  'sonnet-5-6-2026-12-24': {
    model: 'Claude Sonnet 5.6', input: 2, output: 10, checked: '2026-12-24',
    source: 'https://platform.claude.com/docs/en/models/sonnet-5-6/overview',
  },
  'sonnet-4-6-2026-12-24': {
    model: 'Claude Sonnet 4.6 (legacy)', input: 3, output: 15, checked: '2026-12-24',
    source: 'https://platform.claude.com/docs/en/models/sonnet-4-6/overview',
  },
} as const;
export type ApiRateId = keyof typeof apiRates;

/** Standard uncached first-party Claude API, in millionths of one USD. */
export function estimateApiCost(rateId: string, inputTokens: number, outputTokens: number, months: number) {
  if (!Object.hasOwn(apiRates, rateId) || estimateMinor(1, months) === null) return null;
  if (![inputTokens, outputTokens].every((n) => Number.isSafeInteger(n) && n >= 0 && n <= 1_000_000_000)) return null;
  const rate = apiRates[rateId as ApiRateId];
  const inputMicroUsd = inputTokens * months * rate.input;
  const outputMicroUsd = outputTokens * months * rate.output;
  return { rateId, rate, months, inputMicroUsd, outputMicroUsd, totalMicroUsd: inputMicroUsd + outputMicroUsd };
}

/** Positive difference means API costs more. No currency or entitlement conversion. */
export function apiDifferenceMicroUsd(
  api: NonNullable<ReturnType<typeof estimateApiCost>>,
  currency: Currency, basis: PriceBasis, monthlyMinor: number,
) {
  if (currency !== 'USD' || basis !== 'base') return null;
  const plan = estimateMinor(monthlyMinor, api.months);
  return plan === null ? null : api.totalMicroUsd - plan * 10_000;
}
