import { compareRegionalPlans, monthlyWithFeeMinor, type Currency, type PriceBasis, type Region } from './cost.ts';
import { estimateApiCost, type ApiRateId } from './api.ts';

export const periods = [1, 3, 6, 12] as const;
export const maxPlans = 8;
const prefix = '#calc-v1=';

export interface CalculatorState {
  months: (typeof periods)[number];
  currency: Currency;
  basis: PriceBasis;
  plans: Array<{ region: Region; baseMinor: number; feeMinor: number }>;
  api: { rateId: ApiRateId; inputTokens: number; outputTokens: number } | null;
}

function project({ months, currency, basis, plans, api }: CalculatorState): CalculatorState {
  return {
    months, currency, basis,
    plans: plans.map(({ region, baseMinor, feeMinor }) => ({ region, baseMinor, feeMinor })),
    api: api === null ? null : { rateId: api.rateId, inputTokens: api.inputTokens, outputTokens: api.outputTokens },
  };
}

export function calculate(state: CalculatorState) {
  const { months, currency, basis, plans, api } = state;
  if (!periods.includes(months) || !Array.isArray(plans) || plans.length < 2 || plans.length > maxPlans) return null;
  const rows = [];
  for (const [i, { region, baseMinor, feeMinor }] of plans.entries()) {
    const monthlyMinor = monthlyWithFeeMinor(baseMinor, feeMinor);
    if (monthlyMinor === null || (basis === 'base' && feeMinor !== 0)) return null;
    rows.push({ id: String(i + 1), currency, basis, region, monthlyMinor });
  }
  const comparison = compareRegionalPlans(rows, months);
  const usage = api === null ? null : estimateApiCost(api.rateId, api.inputTokens, api.outputTokens, months);
  return comparison && (api === null || usage !== null) ? { comparison, usage } : null;
}

/** Cleartext fragment; generated URLs discard all existing query and hash data. */
export function makeShareUrl(page: URL, state: CalculatorState): string | null {
  try {
    const safe = project(state);
    if (!calculate(safe) || !['https:', 'http:'].includes(page.protocol) || page.username || page.password) return null;
    return `${page.origin}${page.pathname}${prefix}${encodeURIComponent(JSON.stringify(safe))}`;
  } catch {
    return null;
  }
}

export function readShareHash(hash: string): CalculatorState | null {
  if (!hash.startsWith(prefix) || hash.length > 2500) return null;
  try {
    const safe = project(JSON.parse(decodeURIComponent(hash.slice(prefix.length))));
    return calculate(safe) ? safe : null;
  } catch {
    return null;
  }
}
