import { displayCode } from "./currencies";
import type { Rate } from "./types";

/**
 * The RBZ sheet mixes two quoting conventions in its ZiG columns. These
 * currencies are quoted as "ZiG per 1 unit"; every other one is quoted as
 * "units per 1 ZiG" (e.g. ZAR 0.61 means 1 ZiG buys 0.61 rand).
 */
const QUOTED_IN_ZIG = new Set([
  "USD",
  "GBP",
  "EUR",
  "AUD",
  "NZD",
  "BWP",
  "CHF",
  "SDR",
  "XAU",
]);

/** Largest gap allowed between the USD cross and the published figure. */
const CROSS_TOLERANCE = 0.02;

function invert(published: number, usdInZig: number, perUsd: number): number {
  const direct = 1 / published;
  const cross = usdInZig / perUsd;
  // The published figure is rounded to 4 decimals, which is too coarse to
  // invert for small values. Crossing through USD keeps the precision, so
  // prefer it as long as the two agree.
  return Math.abs(cross - direct) / direct <= CROSS_TOLERANCE ? cross : direct;
}

function toZigPerUnit(rate: Rate, usd?: Rate): Rate {
  if (QUOTED_IN_ZIG.has(rate.currency)) return rate;

  const convert = (published: string, usdInZig?: string, perUsd?: string) =>
    String(invert(Number(published), Number(usdInZig), Number(perUsd)));

  return {
    ...rate,
    mid_rate_zwg: convert(rate.mid_rate_zwg, usd?.mid_rate_zwg, rate.mid_rate),
    // Inverting a quote swaps its sides.
    bid_rate_zwg: convert(rate.ask_rate_zwg, usd?.bid_rate_zwg, rate.ask),
    ask_rate_zwg: convert(rate.bid_rate_zwg, usd?.ask_rate_zwg, rate.bid),
  };
}

/**
 * Restates every rate as "ZiG per 1 unit of currency", which is what the UI
 * shows. `usdRates` supplies the USD rows for the same dates; it defaults to
 * the ones already in `rates`.
 */
export function normalizeRates(rates: Rate[], usdRates: Rate[] = rates): Rate[] {
  const usdByDate = new Map<string, Rate>();
  for (const rate of usdRates) {
    if (rate.currency !== "USD") continue;
    if (rate.previous_rate) {
      usdByDate.set(rate.previous_rate.created_at, rate.previous_rate);
    }
  }
  for (const rate of usdRates) {
    if (rate.currency === "USD") usdByDate.set(rate.created_at, rate);
  }

  return rates.map((rate) => ({
    ...toZigPerUnit(rate, usdByDate.get(rate.created_at)),
    previous_rate: rate.previous_rate
      ? toZigPerUnit(
          rate.previous_rate,
          usdByDate.get(rate.previous_rate.created_at)
        )
      : rate.previous_rate,
  }));
}

/** Percentage move since the previous published rate, or null if unknown. */
export function getChange(rate: Rate): number | null {
  const previous = Number(rate.previous_rate?.mid_rate_zwg);
  if (!previous) return null;
  return ((Number(rate.mid_rate_zwg) - previous) / previous) * 100;
}

/** Fixed decimals for ordinary rates, more for tiny ones, fewer for gold. */
export function formatRate(value: string | number): string {
  const n = Number(value);
  if (!Number.isFinite(n)) return "–";
  const digits = n >= 1000 ? 2 : n >= 0.1 ? 4 : 6;
  return n.toLocaleString("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

/** Formats a YYYY-MM-DD date without shifting it across time zones. */
export function formatRateDate(
  date: string,
  options: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "long",
    year: "numeric",
  }
): string {
  const parsed = new Date(`${date.slice(0, 10)}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString("en-GB", { ...options, timeZone: "UTC" });
}

/** Whole days between a published date and today in Harare. */
export function getAgeInDays(date: string): number {
  const today = new Date().toLocaleDateString("en-CA", {
    timeZone: "Africa/Harare",
  });
  return Math.round((Date.parse(today) - Date.parse(date)) / 86_400_000);
}

/** The RBZ cross rate, spelled out because its direction varies by currency. */
export function getUsdCross(rate: Rate): string {
  if (rate.currency === "USD") return "–";
  const code = displayCode(rate.currency);
  // CHF is the exception: quoted in ZiG per franc, but in francs per dollar.
  const pricedInUsd = QUOTED_IN_ZIG.has(rate.currency) && rate.currency !== "CHF";
  return pricedInUsd
    ? `1 ${code} = ${formatRate(rate.mid_rate)} USD`
    : `1 USD = ${formatRate(rate.mid_rate)} ${code}`;
}
